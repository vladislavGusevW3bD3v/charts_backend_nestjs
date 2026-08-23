import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';

@Injectable()
export class AppService {
  public getHello(): string {
    return 'Hello World!';
  }
}
