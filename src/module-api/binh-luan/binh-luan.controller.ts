import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { BinhLuanService } from './binh-luan.service';
// import { CreateBinhLuanDto } from './dto/create-binh-luan.dto';
// import { UpdateBinhLuanDto } from './dto/update-binh-luan.dto';


@Controller('binh-luan')
export class BinhLuanController {
constructor(private readonly binhLuanService: BinhLuanService) {}



@Get()
getAll() {
return this.binhLuanService.getAll();
}

@Post()
create(@Body() body  ) {
return this.binhLuanService.create(body);
}



@Put(':id')
update(@Param('id') id: string, @Body() body) {
return this.binhLuanService.update(+id, body);
}



@Delete(':id')
remove(@Param('id') id: string) {
return this.binhLuanService.remove(+id);
}

@Get('lay-binh-luan-theo-phong/:MaPhong')
getByPhong(@Param('MaPhong') MaPhong: string) {
return this.binhLuanService.getByPhong(+MaPhong);
}
}