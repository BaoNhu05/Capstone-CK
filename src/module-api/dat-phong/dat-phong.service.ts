import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateDatPhongDto, UpdateDatPhongDto } from '../dto/all.dto';


@Injectable()
export class DatPhongService {
private datPhongs: any[] = [];
private idAuto = 1;


getAll() {
return this.datPhongs;
}


getById(id: number) {
const datPhong = this.datPhongs.find(d => d.id === id);
if (!datPhong) throw new NotFoundException('Không tìm thấy đơn đặt phòng');
return datPhong;
}


create(body: CreateDatPhongDto) {
const newBooking = {
id: this.idAuto++,
...body,
ngay_dat: new Date(),
};
this.datPhongs.push(newBooking);
return { message: 'Đặt phòng thành công', data: newBooking };
}


update(id: number, body: UpdateDatPhongDto) {
const index = this.datPhongs.findIndex(d => d.id === id);
if (index === -1) throw new NotFoundException('Không tìm thấy đơn đặt phòng');


this.datPhongs[index] = { ...this.datPhongs[index], ...body };
return { message: 'Cập nhật đặt phòng thành công', data: this.datPhongs[index] };
}


remove(id: number) {
const index = this.datPhongs.findIndex(d => d.id === id);
if (index === -1) throw new NotFoundException('Không tìm thấy đơn đặt phòng');


this.datPhongs.splice(index, 1);
return { message: 'Huỷ đặt phòng thành công' };
}


getByUser(maNguoiDung: number) {
return this.datPhongs.filter(d => d.ma_nguoi_dung === maNguoiDung);
}
}