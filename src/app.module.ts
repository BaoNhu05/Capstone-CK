import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './module-api/auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './modules-system/prisma/prisma.module';
import { TokenModule } from './modules-system/token/token.module';
import { BinhLuanModule } from './module-api/binh-luan/binh-luan.module';
import { DatPhongModule } from './module-api/dat-phong/dat-phong.module';
import { UsersModule } from './module-api/nguoi-dung/nguoi-dung.module';
import { PhongThueModule } from './module-api/phong-thue/phong-thue.module';
import { ViTriModule } from './module-api/vi-tri/vi-tri.module';


@Module({
  imports: [AuthModule, ConfigModule.forRoot(), PrismaModule, TokenModule, BinhLuanModule,DatPhongModule, UsersModule, PhongThueModule, ViTriModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
