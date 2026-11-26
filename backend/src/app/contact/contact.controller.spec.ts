import { INestApplication } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { Test } from '@nestjs/testing';
import { ZodValidationPipe } from 'nestjs-zod';
import request from 'supertest';
import { IS_PUBLIC } from '../../common/decorators/public.decorator';
import { ContactController } from './contact.controller';
import { ContactService } from './contact.service';

const valid = {
  fullName: 'Nguyễn Văn An',
  email: 'An@Example.com',
  message: 'Cho mình hỏi đèn sò điệp size M cao bao nhiêu?',
};

describe('ContactController', () => {
  let app: INestApplication;
  const contactService = { send: jest.fn() };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [ContactController],
      providers: [
        { provide: ContactService, useValue: contactService },
        { provide: APP_PIPE, useClass: ZodValidationPipe },
      ],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(() => app.close());

  beforeEach(() => {
    jest.clearAllMocks();
    contactService.send.mockResolvedValue({ sent: true });
  });

  it('mở công khai và giới hạn số lần gửi', () => {
    const handler = ContactController.prototype.send;
    expect(Reflect.getMetadata(IS_PUBLIC, handler)).toBe(true);
    expect(Reflect.getMetadata('THROTTLER:LIMITdefault', handler)).toBe(5);
  });

  it('hợp lệ → 200, email chuẩn hóa chữ thường', async () => {
    const res = await request(app.getHttpServer()).post('/contact').send(valid);
    expect(res.status).toBe(200);
    expect(contactService.send).toHaveBeenCalledWith({
      ...valid,
      email: 'an@example.com',
    });
  });

  it.each([
    ['thiếu họ tên', { ...valid, fullName: '' }],
    ['email sai', { ...valid, email: 'khong-phai-email' }],
    ['số điện thoại sai', { ...valid, phone: '123' }],
    ['nội dung quá ngắn', { ...valid, message: 'ngắn' }],
    ['nội dung quá dài', { ...valid, message: 'a'.repeat(2001) }],
    ['field lạ', { ...valid, isAdmin: true }],
  ])('%s → 400, không gọi service', async (_name, body) => {
    const res = await request(app.getHttpServer()).post('/contact').send(body);
    expect(res.status).toBe(400);
    expect(contactService.send).not.toHaveBeenCalled();
  });
});
