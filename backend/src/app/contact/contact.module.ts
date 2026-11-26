import { Module } from '@nestjs/common';
import { MailUtilModule } from '../../common/utils/mail-util/mail-util.module';
import { ContactController } from './contact.controller';
import { ContactService } from './contact.service';

@Module({
  imports: [MailUtilModule],
  controllers: [ContactController],
  providers: [ContactService],
})
export class ContactModule {}
