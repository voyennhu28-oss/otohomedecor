'use client';

import {
  Delete02Icon,
  ImageUpload01Icon,
  StarIcon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRef, useState } from 'react';
import { toast } from 'sonner';

import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { FormAlert } from '@/components/form-alert';
import { RemoteImage } from '@/components/remote-image';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useMe } from '@/features/auth/hooks/use-me';
import type { ImageItem } from '@/features/products/types';
import {
  removeStoredReview,
  type StoredReview,
  upsertStoredReview,
} from '@/features/reviews/my-review-store';
import { ApiError } from '@/lib/api-client';
import { validateImageFiles } from '@/lib/image-files';
import { cn } from '@/lib/utils';
import { reviewService } from '@/services/review.service';

const MAX_REVIEW_IMAGES = 5;
const STARS = [1, 2, 3, 4, 5] as const;

export type ReviewTarget = {
  productID: string;
  productName: string;
  orderID?: string;
  existing?: StoredReview | null;
};

export function ReviewDialog({
  target,
  onClose,
  onChanged,
}: {
  target: ReviewTarget | null;
  onClose: () => void;
  onChanged?: () => void;
}) {
  if (!target) return null;
  const key = `${target.productID}-${target.orderID ?? 'any'}-${target.existing?.id ?? 'new'}`;

  return (
    <ReviewDialogInner
      key={key}
      target={target}
      onClose={onClose}
      onChanged={onChanged}
    />
  );
}

function ReviewDialogInner({
  target,
  onClose,
  onChanged,
}: {
  target: ReviewTarget;
  onClose: () => void;
  onChanged?: () => void;
}) {
  const { data: me } = useMe();
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [activeReview, setActiveReview] = useState<StoredReview | null>(
    target.existing ?? null,
  );
  const [rating, setRating] = useState(target.existing?.rating ?? 5);
  const [comment, setComment] = useState(target.existing?.comment ?? '');
  const [images, setImages] = useState<ImageItem[]>(
    target.existing?.images ?? [],
  );
  const [pendingFiles, setPendingFiles] = useState<File[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const invalidateReviews = (productID: string) => {
    queryClient.invalidateQueries({ queryKey: ['product-reviews', productID] });
    onChanged?.();
  };

  const saveMutation = useMutation({
    mutationFn: async () => {
      const trimmed = comment.trim();

      if (!activeReview) {
        const created = await reviewService.create(target.productID, {
          rating,
          ...(trimmed ? { comment: trimmed } : {}),
          ...(target.orderID ? { orderID: target.orderID } : {}),
        });

        let finalImages = created.images;
        if (pendingFiles.length > 0) {
          try {
            finalImages = await reviewService.uploadImages(
              created.id,
              pendingFiles,
            );
          } catch (uploadErr) {
            const savedPartial: StoredReview = {
              id: created.id,
              productID: target.productID,
              orderID: target.orderID ?? null,
              rating: created.rating,
              comment: created.comment,
              images: created.images,
              updatedAt: created.updatedAt,
            };
            if (me) upsertStoredReview(me.id, savedPartial);
            setActiveReview(savedPartial);
            invalidateReviews(target.productID);
            throw uploadErr;
          }
        }

        const saved: StoredReview = {
          id: created.id,
          productID: target.productID,
          orderID: target.orderID ?? null,
          rating: created.rating,
          comment: created.comment,
          images: finalImages,
          updatedAt: created.updatedAt,
        };
        if (me) upsertStoredReview(me.id, saved);
        return { saved, mode: 'create' as const };
      }

      const body: { rating?: number; comment?: string | null } = {};
      if (rating !== activeReview.rating) body.rating = rating;
      if (trimmed !== (activeReview.comment ?? '')) {
        body.comment = trimmed || null;
      }

      const updated =
        Object.keys(body).length > 0
          ? await reviewService.update(activeReview.id, body)
          : null;

      let nextImages = updated?.images ?? images;
      if (pendingFiles.length > 0) {
        nextImages = await reviewService.uploadImages(
          activeReview.id,
          pendingFiles,
        );
      }

      const saved: StoredReview = {
        id: activeReview.id,
        productID: target.productID,
        orderID: activeReview.orderID,
        rating: updated?.rating ?? activeReview.rating,
        comment: updated !== null ? updated.comment : activeReview.comment,
        images: nextImages,
        updatedAt: updated?.updatedAt ?? new Date().toISOString(),
      };
      if (me) upsertStoredReview(me.id, saved);
      return { saved, mode: 'edit' as const };
    },
    onSuccess: (res) => {
      invalidateReviews(target.productID);
      toast.success(
        res.mode === 'create'
          ? 'Cảm ơn bạn đã gửi đánh giá'
          : 'Đã cập nhật đánh giá',
      );
      onClose();
    },
    onError: (err) => {
      if (err instanceof ApiError && err.status === 404 && activeReview && me) {
        removeStoredReview(me.id, activeReview.id);
        setActiveReview(null);
      }
      setErrorMsg(err.message);
    },
  });

  const removeImageMutation = useMutation({
    mutationFn: (publicID: string) =>
      reviewService.removeOwnImage(activeReview!.id, publicID),
    onSuccess: (nextImages) => {
      setImages(nextImages);
      if (activeReview && me) {
        const saved: StoredReview = {
          ...activeReview,
          images: nextImages,
          updatedAt: new Date().toISOString(),
        };
        setActiveReview(saved);
        upsertStoredReview(me.id, saved);
        invalidateReviews(target.productID);
      }
      toast.success('Đã gỡ ảnh');
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteReviewMutation = useMutation({
    mutationFn: () => reviewService.remove(activeReview!.id),
    onSuccess: () => {
      if (activeReview && me) {
        removeStoredReview(me.id, activeReview.id);
        invalidateReviews(target.productID);
      }
      toast.success('Đã xóa đánh giá');
      setConfirmDelete(false);
      onClose();
    },
    onError: (err) => {
      toast.error(err.message);
      setConfirmDelete(false);
    },
  });

  const totalImages = images.length + pendingFiles.length;
  const remainingSlots = Math.max(0, MAX_REVIEW_IMAGES - totalImages);

  const handlePickFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const list = Array.from(files);
    const error = validateImageFiles(list, remainingSlots);
    if (error) {
      setErrorMsg(error);
      return;
    }
    setErrorMsg(null);
    setPendingFiles((prev) => [...prev, ...list]);
  };

  const pending = saveMutation.isPending || deleteReviewMutation.isPending;

  return (
    <>
      <Dialog open onOpenChange={(next) => !next && !pending && onClose()}>
        <DialogContent className='rounded-sm sm:max-w-lg'>
          <DialogHeader>
            <DialogTitle className='text-2xl'>
              {activeReview ? 'Sửa đánh giá' : 'Viết đánh giá'}
            </DialogTitle>
            <DialogDescription className='line-clamp-1'>
              {target.productName}
            </DialogDescription>
          </DialogHeader>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setErrorMsg(null);
              saveMutation.mutate();
            }}
            className='flex flex-col gap-5'
          >
            <div className='flex flex-col gap-2'>
              <span className='text-sm font-medium'>
                Mức độ hài lòng
                <span aria-hidden='true' className='ml-0.5 text-destructive'>
                  *
                </span>
              </span>
              <div className='flex items-center gap-1'>
                {STARS.map((star) => (
                  <button
                    key={star}
                    type='button'
                    onClick={() => setRating(star)}
                    aria-label={`${star} sao`}
                    className='rounded-sm p-1 transition-transform hover:scale-105'
                  >
                    <HugeiconsIcon
                      icon={StarIcon}
                      size={24}
                      strokeWidth={1.5}
                      className={cn(
                        star <= rating
                          ? 'fill-foreground text-foreground'
                          : 'text-border',
                      )}
                    />
                  </button>
                ))}
                <span className='ml-2 text-sm text-muted-foreground tabular-nums'>
                  {rating} / 5 sao
                </span>
              </div>
            </div>

            <div className='flex flex-col gap-2'>
              <label htmlFor='review-comment' className='text-sm font-medium'>
                Nhận xét
              </label>
              <Textarea
                id='review-comment'
                rows={4}
                maxLength={2000}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder='Chia sẻ cảm nhận về chất liệu, ánh sáng, kích thước sản phẩm…'
                className='rounded-sm'
              />
            </div>

            <div className='flex flex-col gap-2.5'>
              <div className='flex items-center justify-between'>
                <span className='text-sm font-medium'>
                  Hình ảnh ({totalImages}/{MAX_REVIEW_IMAGES})
                </span>
                {remainingSlots > 0 && (
                  <Button
                    type='button'
                    variant='outline'
                    size='sm'
                    onClick={() => fileInputRef.current?.click()}
                    className='gap-1.5 rounded-sm text-xs'
                  >
                    <HugeiconsIcon
                      icon={ImageUpload01Icon}
                      size={14}
                      strokeWidth={1.75}
                    />
                    Thêm ảnh
                  </Button>
                )}
              </div>

              <input
                ref={fileInputRef}
                type='file'
                accept='image/jpeg,image/png,image/webp'
                multiple
                className='hidden'
                onChange={(e) => {
                  handlePickFiles(e.target.files);
                  e.target.value = '';
                }}
              />

              {(images.length > 0 || pendingFiles.length > 0) && (
                <ul className='flex flex-wrap gap-2'>
                  {images.map((img) => (
                    <li
                      key={img.publicID ?? img.url}
                      className='group relative size-18 overflow-hidden rounded-sm border bg-secondary/40'
                    >
                      <RemoteImage
                        src={img.url}
                        alt=''
                        sizes='72px'
                        className='object-cover'
                      />
                      {img.publicID && (
                        <button
                          type='button'
                          aria-label='Xóa ảnh này'
                          disabled={removeImageMutation.isPending}
                          onClick={() =>
                            removeImageMutation.mutate(img.publicID!)
                          }
                          className='absolute top-1 right-1 flex size-5 items-center justify-center rounded-sm bg-background/90 text-foreground shadow-xs hover:text-destructive'
                        >
                          <HugeiconsIcon
                            icon={Delete02Icon}
                            size={12}
                            strokeWidth={1.75}
                          />
                        </button>
                      )}
                    </li>
                  ))}
                  {pendingFiles.map((file, index) => (
                    <li
                      key={`${file.name}-${index}`}
                      className='relative flex size-18 items-center justify-center overflow-hidden rounded-sm border border-dashed bg-muted/50 px-1 text-center text-[10px] text-muted-foreground'
                    >
                      <span className='line-clamp-2 break-all'>
                        {file.name}
                      </span>
                      <button
                        type='button'
                        aria-label={`Bỏ ảnh ${file.name}`}
                        onClick={() =>
                          setPendingFiles((prev) =>
                            prev.filter((_, i) => i !== index),
                          )
                        }
                        className='absolute top-1 right-1 flex size-5 items-center justify-center rounded-sm bg-background/90 text-foreground shadow-xs hover:text-destructive'
                      >
                        <HugeiconsIcon
                          icon={Delete02Icon}
                          size={12}
                          strokeWidth={1.75}
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <p className='text-xs text-muted-foreground'>
                Hỗ trợ JPG, PNG, WebP, tối đa 5MB mỗi ảnh.
              </p>
            </div>

            {errorMsg && <FormAlert>{errorMsg}</FormAlert>}

            <DialogFooter className='flex-wrap justify-between gap-2 sm:justify-between'>
              <div>
                {activeReview && (
                  <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    disabled={pending}
                    onClick={() => setConfirmDelete(true)}
                    className='rounded-sm text-destructive hover:bg-destructive/10 hover:text-destructive'
                  >
                    Xóa đánh giá
                  </Button>
                )}
              </div>
              <div className='flex gap-2'>
                <Button
                  type='button'
                  variant='outline'
                  size='sm'
                  disabled={pending}
                  onClick={onClose}
                  className='rounded-sm'
                >
                  Đóng
                </Button>
                <Button
                  type='submit'
                  size='sm'
                  disabled={pending}
                  className='rounded-sm'
                >
                  {saveMutation.isPending
                    ? 'Đang gửi…'
                    : activeReview
                      ? 'Lưu đánh giá'
                      : 'Gửi đánh giá'}
                </Button>
              </div>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        content={
          confirmDelete
            ? {
                title: 'Xóa đánh giá này?',
                description:
                  'Đánh giá và hình ảnh đính kèm sẽ bị xóa vĩnh viễn.',
                confirmLabel: 'Xóa đánh giá',
                destructive: true,
              }
            : null
        }
        pending={deleteReviewMutation.isPending}
        onConfirm={() => deleteReviewMutation.mutate()}
        onClose={() => setConfirmDelete(false)}
      />
    </>
  );
}
