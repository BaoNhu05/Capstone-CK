import { Module } from '@nestjs/common';
import { UsersService } from './nguoi-dung.service';
import { UsersController } from './nguoi-dung.controller';



@Module({
controllers: [UsersController],
providers: [UsersService],
})
export class UsersModule {}