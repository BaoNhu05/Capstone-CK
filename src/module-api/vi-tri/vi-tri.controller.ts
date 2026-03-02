import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ViTriService } from './vi-tri.service';

@Controller('vi-tri')
export class ViTriController {
  constructor(private readonly viTriService: ViTriService) {}

  @Get()
  getAll() {
    return this.viTriService.getAll();
  }

  @Post()
  create(@Body() body: any) {
    return this.viTriService.create(body);
  }

  @Get('phan-trang-tim-kiem')
  paginate(@Query('page') page = '1', @Query('pageSize') pageSize = '5') {
    return this.viTriService.paginate(+page, +pageSize);
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.viTriService.getById(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.viTriService.update(+id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.viTriService.remove(+id);
  }

  @Post('upload-hinh-vitri')
  uploadImage() {
    return { message: 'Upload hình vị trí (demo)' };
  }
}
