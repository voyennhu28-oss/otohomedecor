import { PrismaClient, Role } from '@prisma/client';

try {
  process.loadEnvFile('.env');
} catch {
}

const prisma = new PrismaClient();

async function main() {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Không chạy db:clear khi NODE_ENV=production');
  }
  if (!process.argv.includes('--yes')) {
    throw new Error(
      'Lệnh này XÓA TOÀN BỘ dữ liệu (trừ tài khoản admin trong SEED_ADMIN_EMAIL) và không hoàn tác được.\n' +
        'Chạy lại với: npm run db:clear -- --yes',
    );
  }

  const keepEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  if (!keepEmail) {
    throw new Error('Chưa đặt SEED_ADMIN_EMAIL: không biết giữ lại tài khoản admin nào');
  }
  const admin = await prisma.user.findUnique({
    where: { email: keepEmail },
    select: { id: true, role: true, deletedAt: true },
  });
  if (!admin || admin.role !== Role.admin || admin.deletedAt) {
    throw new Error(
      `Chưa có admin ${keepEmail}: chạy "npm run db:seed:admin" trước để không bị khóa ngoài trang quản trị`,
    );
  }

  const db = (process.env.DATABASE_URL ?? '').replace(/\/\/[^@]*@/, '//***@');
  console.log(`Xóa dữ liệu trong ${db}`);

  const [reviews, payments, orders, carts, addresses, variants, products, childCategories, categories, collections, promotions, zones, users] =
    await prisma.$transaction([
      prisma.review.deleteMany({}),
      prisma.payment.deleteMany({}),
      prisma.order.deleteMany({}),
      prisma.cart.deleteMany({}),
      prisma.address.deleteMany({}),
      prisma.productVariant.deleteMany({}),
      prisma.product.deleteMany({}),
      prisma.category.deleteMany({ where: { parentID: { not: null } } }),
      prisma.category.deleteMany({}),
      prisma.collection.deleteMany({}),
      prisma.promotion.deleteMany({}),
      prisma.shippingZone.deleteMany({}),
      prisma.user.deleteMany({ where: { id: { not: admin.id } } }),
      prisma.user.update({ where: { id: admin.id }, data: { wishlistProductIDs: { set: [] } } }),
    ]);

  console.log(
    [
      `• ${users.count} tài khoản (giữ lại ${keepEmail})`,
      `• ${childCategories.count + categories.count} danh mục, ${collections.count} bộ sưu tập`,
      `• ${products.count} sản phẩm, ${variants.count} variant, ${reviews.count} review`,
      `• ${orders.count} đơn hàng, ${payments.count} giao dịch, ${carts.count} giỏ hàng, ${addresses.count} địa chỉ`,
      `• ${promotions.count} mã giảm giá, ${zones.count} vùng giao hàng`,
    ].join('\n'),
  );
  console.log('Xong. Ảnh đã upload lên Cloudinary không bị xóa.');
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
