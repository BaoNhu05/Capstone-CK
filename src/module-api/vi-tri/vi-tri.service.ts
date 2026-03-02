import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateViTriDto, UpdateViTriDto } from '../dto/all.dto';

@Injectable()
export class ViTriService {
  private viTri: any[] = [];
  private idAuto = 1;

  getAll() {
    return this.viTri;
  }

  getById(id: number) {
    const vt = this.viTri.find(v => v.id === id);
    if (!vt) throw new NotFoundException('Không tìm thấy vị trí');
    return vt;
  }

  create(body: CreateViTriDto) {
    const newVT = {
      id: this.idAuto++,
      ...body,
      created_at: new Date(),
    };
    this.viTri.push(newVT);
    return { message: 'Tạo vị trí thành công', data: newVT };
  }

  update(id: number, body: UpdateViTriDto) {
    const index = this.viTri.findIndex(v => v.id === id);
    if (index === -1) throw new NotFoundException('Không tìm thấy vị trí');

    this.viTri[index] = { ...this.viTri[index], ...body };
    return { message: 'Cập nhật vị trí thành công', data: this.viTri[index] };
  }

  remove(id: number) {
    const index = this.viTri.findIndex(v => v.id === id);
    if (index === -1) throw new NotFoundException('Không tìm thấy vị trí');

    this.viTri.splice(index, 1);
    return { message: 'Xoá vị trí thành công' };
  }

  paginate(page: number, pageSize: number) {
    const start = (page - 1) * pageSize;
    return {
      page,
      pageSize,
      total: this.viTri.length,
      data: this.viTri.slice(start, start + pageSize),
    };
  }
}
