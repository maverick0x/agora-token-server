import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getMessage(): Record<string, any> {
    return {
      status: 'OK',
      message: 'Agora Token Server is running!',
    };
  }
}
