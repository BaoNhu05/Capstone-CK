import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { UsersService } from './nguoi-dung.service';




@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  
  @Get()
  getAll() {
    return this.usersService.getAll();
  }

  
  @Get('search/:TenNguoiDung')
  search(@Param('TenNguoiDung') keyword: string) {
    return this.usersService.search(keyword);
  }

  @Get('phan-trang-tim-kiem')
  paginate(
    @Query('page') page = '1',
    @Query('pageSize') pageSize = '5',
  ) {
    return this.usersService.paginate(+page, +pageSize);
  }

  
  @Get(':id')
  getById(@Param('id') id: string) {
    return this.usersService.getById(+id);
  }

  @Post()
  create(@Body() body) {
    return this.usersService.create(body);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body) {
    return this.usersService.update(+id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}
