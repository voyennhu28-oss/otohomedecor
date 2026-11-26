import { Logger, ServiceUnavailableException } from '@nestjs/common';
import type { ConfigService } from '@nestjs/config';
import type { MailUtilService } from '../../common/utils/mail-util/mail-util.service';
import { ContactService } from './contact.service';

const dto = {
  fullName: 'Nguyễn\nVăn An',
  email: 'an@example.com',
  phone: '0912345678',
  subject: 'Hỏi\r\nkích thước',
  message: 'Cho mình hỏi <b>đèn</b> sò điệp size M cao bao nhiêu?',
};

const build = (receiver?: string) => {
  const mail = { send: jest.fn().mockResolvedValue(undefined) };
  const config = { get: jest.fn(() => receiver) };
  const service = new ContactService(
    mail as unknown as MailUtilService,
    config as unknown as ConfigService,
  );
  return { service, mail };
};

describe('ContactService', () => {
  it('gửi tới CONTACT_EMAIL, replyTo là email khách', async () => {
    const { service, mail } = build('shop@example.com');

    await expect(service.send(dto)).resolves.toEqual({ sent: true });

    const [params] = mail.send.mock.calls[0];
    expect(params.to).toBe('shop@example.com');
    expect(params.replyTo).toBe('an@example.com');
    expect(params.text).toContain('0912345678');
    expect(params.text).toContain(dto.message);
  });

  it('tiêu đề email không chứa xuống dòng (chặn chèn header)', async () => {
    const { service, mail } = build('shop@example.com');
    await service.send(dto);
    const [{ subject }] = mail.send.mock.calls[0];
    expect(subject).toBe('[Liên hệ] Hỏi kích thước - Nguyễn Văn An');
    expect(subject).not.toMatch(/[\r\n]/);
  });

  it('nội dung HTML được escape', async () => {
    const { service, mail } = build('shop@example.com');
    await service.send(dto);
    const [{ html }] = mail.send.mock.calls[0];
    expect(html).toContain('&lt;b&gt;đèn&lt;/b&gt;');
    expect(html).not.toContain('<b>đèn</b>');
  });

  it('không có số điện thoại / chủ đề vẫn gửi được', async () => {
    const { service, mail } = build('shop@example.com');
    await service.send({ ...dto, phone: undefined, subject: undefined });
    const [{ subject, text }] = mail.send.mock.calls[0];
    expect(subject).toBe('[Liên hệ] Tin nhắn mới - Nguyễn Văn An');
    expect(text).toContain('không để lại');
  });

  it('chưa cấu hình CONTACT_EMAIL → 503, không gửi', async () => {
    const { service, mail } = build(undefined);
    await expect(service.send(dto)).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
    expect(mail.send).not.toHaveBeenCalled();
  });

  it('SMTP lỗi → 503 và ghi log', async () => {
    const error = jest.spyOn(Logger.prototype, 'error').mockImplementation();
    const { service, mail } = build('shop@example.com');
    mail.send.mockRejectedValue(new Error('smtp down'));

    await expect(service.send(dto)).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
    expect(error).toHaveBeenCalled();
    error.mockRestore();
  });
});
