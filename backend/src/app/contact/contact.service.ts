import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MailUtilService } from '../../common/utils/mail-util/mail-util.service';
import { safeHtml } from '../../common/utils/string-util/html.util';
import type { ContactDto } from './dto/contact.dto';

const oneLine = (value: string) => value.replace(/\s+/g, ' ').trim();

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);
  private readonly receiver?: string;

  constructor(
    private readonly mailUtilService: MailUtilService,
    config: ConfigService,
  ) {
    this.receiver = config.get<string>('CONTACT_EMAIL');
  }

  async send(dto: ContactDto) {
    if (!this.receiver) {
      throw new ServiceUnavailableException(
        'Cửa hàng chưa nhận tin nhắn qua website, vui lòng liên hệ bằng điện thoại hoặc email',
      );
    }

    const fullName = oneLine(dto.fullName);
    const topic = dto.subject ? oneLine(dto.subject) : 'Tin nhắn mới';
    const phone = dto.phone ?? 'không để lại';

    try {
      await this.mailUtilService.send({
        to: this.receiver,
        replyTo: dto.email,
        subject: `[Liên hệ] ${topic} - ${fullName}`,
        text: `Người gửi: ${fullName}\nEmail: ${dto.email}\nSố điện thoại: ${phone}\nChủ đề: ${topic}\n\n${dto.message}`,
        html: safeHtml`<p><strong>Người gửi:</strong> ${fullName}<br><strong>Email:</strong> ${dto.email}<br><strong>Số điện thoại:</strong> ${phone}<br><strong>Chủ đề:</strong> ${topic}</p><p style="white-space:pre-line">${dto.message}</p><p style="color:#888">Trả lời email này để phản hồi trực tiếp cho khách.</p>`,
      });
    } catch (error) {
      this.logger.error(
        'Gửi email liên hệ thất bại',
        error instanceof Error ? error.stack : String(error),
      );
      throw new ServiceUnavailableException(
        'Chưa gửi được tin nhắn, vui lòng thử lại sau',
      );
    }

    return { sent: true };
  }
}
