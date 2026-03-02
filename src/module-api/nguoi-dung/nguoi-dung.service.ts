import { Injectable, NotFoundException } from '@nestjs/common';
import { CapNhatNguoiDungDto, CreateNguoiDungDto } from '../dto/all.dto';


@Injectable()
export class UsersService {
private users: any[] = [];
private idAuto = 1;


getAll() {
return this.users;
}


getById(id: number) {
const user = this.users.find(u => u.id === id);
if (!user) throw new NotFoundException('Không tìm thấy người dùng');
return user;
}
create(body: CreateNguoiDungDto) {
const newUser = {
id: this.idAuto++,
...body,
created_at: new Date(),
};
this.users.push(newUser);
return { message: 'Tạo người dùng thành công', data: newUser };
}


update(id: number, body: CapNhatNguoiDungDto) {
const index = this.users.findIndex(u => u.id === id);
if (index === -1) throw new NotFoundException('Không tìm thấy người dùng');


this.users[index] = { ...this.users[index], ...body };
return { message: 'Cập nhật người dùng thành công', data: this.users[index] };
}
remove(id: number) {
const index = this.users.findIndex(u => u.id === id);
if (index === -1) throw new NotFoundException('Không tìm thấy người dùng');


this.users.splice(index, 1);
return { message: 'Xoá người dùng thành công' };
}


search(keyword: string) {
return this.users.filter(u =>
u.name?.toLowerCase().includes(keyword.toLowerCase()),
);
}
paginate(page: number, pageSize: number) {
const start = (page - 1) * pageSize;
const end = start + pageSize;
return {
page,
pageSize,
total: this.users.length,
data: this.users.slice(start, end),
};
}
}