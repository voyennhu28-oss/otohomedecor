import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public } from '../../common/decorators/public.decorator';
import { STRICT_THROTTLE } from '../../common/security/rate-limit/rate-limit.const';
import { ContactService } from './contact.service';
import { ContactDto } from './dto/contact.dto';

@ApiTags('Contact')
@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Public()
  @Throttle(STRICT_THROTTLE)
  @HttpCode(200)
  @Post()
  send(@Body() dto: ContactDto) {
    return this.contactService.send(dto);
  }
}
