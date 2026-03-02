import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { PhongThueService } from './phong-thue.service';

@Controller('phong-thue')
export class PhongThueController {
  constructor(private readonly phongService: PhongThueService) {}

  @Get()
  getAll() {
    return this.phongService.getAll();
  }

  @Post()
  create(@Body() body: any) {
    return this.phongService.create(body);
  }

  @Get('lay-phong-theo-vi-tri')
  layPhongTheoViTri(@Query('maViTri') maViTri: string) {
    return this.phongService.layPhongTheoViTri(+maViTri);
  }

  @Get('phan-trang-tim-kiem')
  paginate(@Query('page') page = '1', @Query('pageSize') pageSize = '5') {
    return this.phongService.paginate(+page, +pageSize);
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.phongService.getById(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.phongService.update(+id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.phongService.remove(+id);
  }

  @Post('upload-hinh-phong')
  uploadImage() {
    return { message: 'Upload hình phòng (demo)' };
  }
}
