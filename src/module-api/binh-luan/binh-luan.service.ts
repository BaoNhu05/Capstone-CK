import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBinhLuanDto, UpdateBinhLuanDto } from '../dto/all.dto';


@Injectable()
export class BinhLuanService {
private binhLuans: any[] = [];
private idAuto = 1;


getAll() {
return this.binhLuans;
}


create(body: CreateBinhLuanDto) {
const newComment = {
id: this.idAuto++,
...body,
ngay_binh_luan: new Date(),
};
this.binhLuans.push(newComment);
return { message: 'Thêm bình luận thành công', data: newComment };
}


update(id: number, body: UpdateBinhLuanDto) {
    const index = this.binhLuans.findIndex(b => b.id === id);
if (index === -1) throw new NotFoundException('Không tìm thấy bình luận');


this.binhLuans[index] = { ...this.binhLuans[index], ...body };
return { message: 'Cập nhật thành công', data: this.binhLuans[index] };
}


remove(id: number) {
const index = this.binhLuans.findIndex(b => b.id === id);
if (index === -1) throw new NotFoundException('Không tìm thấy bình luận');


this.binhLuans.splice(index, 1);
return { message: 'Xoá bình luận thành công' };
}


getByPhong(maPhong: number) {
return this.binhLuans.filter(b => b.ma_phong === maPhong);
}
}