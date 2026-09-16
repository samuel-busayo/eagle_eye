import { Controller, Post } from '@nestjs/common';
import { DemoService } from './demo.service';

@Controller('demo')
export class DemoController {
  constructor(private readonly demoService: DemoService) {}

  /** Clears all ResultRecords and restarts the live-feed simulator from zero. */
  @Post('reset')
  reset() {
    return this.demoService.reset();
  }
}
