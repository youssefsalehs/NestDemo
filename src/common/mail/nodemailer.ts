import { type Mailer } from '@nestjs/mail';
import { Injectable } from '@nestjs/common';

@Injectable()
class NodemailerService {
  constructor(private readonly mailer: Mailer) {}
  async sendEmail(to: string, subject: string, html: string) {
    await this.mailer.send({ to, subject, html });
  }
}
