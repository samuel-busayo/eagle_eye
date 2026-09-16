import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
@UseGuards(AuthGuard('jwt'))
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('summary')
  getSummary(
    @Query('level') level: 'district' | 'lga' | 'ward' = 'district',
    @Query('id') id?: string,
  ) {
    return this.dashboardService.getSummary(level, id);
  }

  @Get('wards')
  getWards(@Query('lga_id') lgaId?: string) {
    return this.dashboardService.getWards(lgaId);
  }

  @Get('activity')
  getActivity(@Query('lga_id') lgaId?: string) {
    return this.dashboardService.getActivity(lgaId);
  }
}
