import { BadRequestException, Injectable } from "@nestjs/common";
import { LoginDto } from "./dto/login.dto";
import { PrismaService } from "src/modules-system/prisma/prisma.service";
import * as bcrypt from 'bcrypt';
import { TokenService } from "src/modules-system/token/token.service";

@Injectable()
export class AuthService {
    
    constructor(
        private prisma: PrismaService, 
        private tokenService: TokenService,
    ) {}
    async register(body) {
    const { email, pass_word, name } = body;

    const exist = await this.prisma.nguoiDung.findFirst({ where: { email } });
    if (exist) throw new BadRequestException('Email đã tồn tại');

    const hash = await bcrypt.hash(pass_word, 10);

    return this.prisma.nguoiDung.create({
      data: { email, pass_word: hash, name },
    });
  }

    async login(body: LoginDto) {  
    const { email, pass_word } =body;

    // const articles = await this.prisma123.nguoiDung.findMany()
    // return articles

    // // const article = await this.prisma123.articles.findMany()

    // // const article = await this.prisma123.nguoi_dung.findMany()
    // // return article
    // Kiểm tra email người dùng có tồn tại trong db hay không
    // nếu mà tồn tại => đi tiếp
    // nếu mà chưa tồn => trả lỗi (Xin vui lòng đăng ký trước khi đăng nhập)
    const userExits = await this.prisma.nguoiDung.findFirst({
      where: {
        email: email,
      },
    });
    if (!userExits) {
      throw new BadRequestException('Xin vui lòng đăng ký trước khi đăng nhập');
      // throw new BadRequestException("Account Invalid")
    }

    if(!userExits.pass_word) {
      throw new BadRequestException("Đăng nhập bằng google để cập nhật mật khẩu")
    }

    // kiểm tra password
    const isPassword = pass_word === userExits.pass_word;
    // const isPassword = await bcrypt.compare(mat_khau, userExits.mat_khau);
    // const hashPassword = await bcrypt.hash(mat_khau, 10);

    // const isPassword = await bcrypt.compare(
    //   pass_word,
    //   userExits.pass_word,
    // );
    if (!isPassword) {
      throw new BadRequestException('Mật khẩu chưa chính xác');
      // throw new BadRequestException("Account Invalid")
    }


    

    // Encrypt: MÃ HOÁ
    // mã hoá 2 chiều: CÓ THỂ DỊCH NGƯỢC

    const tokens = this.tokenService.createTokens(userExits.id);

    return tokens;
    }
    
}