import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePhongDto, UpdatePhongDto } from '../dto/all.dto';

@Injectable()
export class PhongThueService {
  private phongThue: any[] = [];
  private idAuto = 1;

  getAll() {
    return this.phongThue;
  }

  getById(id: number) {
    const phong = this.phongThue.find(p => p.id === id);
    if (!phong) throw new NotFoundException('Không tìm thấy phòng');
    return phong;
  }

  create(body: CreatePhongDto) {
    const newPhong = {
      id: this.idAuto++,
      ...body,
      created_at: new Date(),
    };
    this.phongThue.push(newPhong);
    return { message: 'Tạo phòng thành công', data: newPhong };
  }

  update(id: number, body: UpdatePhongDto) {
    const index = this.phongThue.findIndex(p => p.id === id);
    if (index === -1) throw new NotFoundException('Không tìm thấy phòng');

    this.phongThue[index] = { ...this.phongThue[index], ...body };
    return { message: 'Cập nhật phòng thành công', data: this.phongThue[index] };
  }

  remove(id: number) {
    const index = this.phongThue.findIndex(p => p.id === id);
    if (index === -1) throw new NotFoundException('Không tìm thấy phòng');

    this.phongThue.splice(index, 1);
    return { message: 'Xoá phòng thành công' };
  }

  layPhongTheoViTri(maViTri: number) {
    return this.phongThue.filter(p => p.maViTri === maViTri);
  }

  paginate(page: number, pageSize: number) {
    const start = (page - 1) * pageSize;
    return {
      page,
      pageSize,
      total: this.phongThue.length,
      data: this.phongThue.slice(start, start + pageSize),
    };
  }
}
