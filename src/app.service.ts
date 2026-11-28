import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  estado(): string {
    return 'Hola sistema api funcciona';
  }
}
