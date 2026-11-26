import { describe, expect, it } from 'vitest';

import { getAllPosts, getPost, getRelatedPosts } from '@/features/blog/posts';

describe('blog posts', () => {
  it('mới nhất lên đầu', () => {
    const dates = getAllPosts().map((post) => post.publishedAt);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it('slug không trùng và đúng định dạng URL', () => {
    const slugs = getAllPosts().map((post) => post.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('getPost: có thì trả bài, không có thì undefined', () => {
    const [first] = getAllPosts();
    expect(getPost(first.slug)).toBe(first);
    expect(getPost('khong-co')).toBeUndefined();
  });

  it('getRelatedPosts: bỏ bài đang xem, giới hạn số lượng', () => {
    const [first] = getAllPosts();
    const related = getRelatedPosts(first.slug, 2);
    expect(related).toHaveLength(2);
    expect(related.map((post) => post.slug)).not.toContain(first.slug);
  });
});
