import { Controller, Get, Version } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  // Get request for home page
  @ApiTags('Home')
  @Get()
  @Version('1')
  getHello(): string {
    return this.appService.getHello();
  }
}
