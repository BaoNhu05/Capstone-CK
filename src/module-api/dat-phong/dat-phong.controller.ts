import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { DatPhongService } from './dat-phong.service';


@Controller('dat-phong')
export class DatPhongController {
constructor(private readonly datPhongService: DatPhongService) {}



@Get()
getAll() {
return this.datPhongService.getAll();
}



@Get(':id')
getById(@Param('id') id: string) {
return this.datPhongService.getById(+id);
}



@Post()
create(@Body() body) {
return this.datPhongService.create(body);
}



@Put(':id')
update(@Param('id') id: string, @Body() body) {
return this.datPhongService.update(+id, body);
}

@Delete(':id')
remove(@Param('id') id: string) {
return this.datPhongService.remove(+id);
}



@Get('lay-theo-nguoi-dung/:maNguoiDung')
getByUser(@Param('MaNguoiDung') MaNguoiDung: string) {
return this.datPhongService.getByUser(+MaNguoiDung);
}
}