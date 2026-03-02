import { IsBoolean, IsDateString, IsEmail, IsInt, IsNotEmpty, IsOptional, IsString, Matches, Max, Min, MinLength } from "class-validator";


export class CreateBinhLuanDto {
  @IsInt()
  ma_phong?: number;

  @IsString()
  @IsNotEmpty()
  noi_dung?: string;

  @IsInt()
  @Min(1)
  @Max(5)
  sao_binh_luan?: number;
}

export class UpdateBinhLuanDto {
  @IsOptional()
  @IsString()
  noi_dung?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  sao_binh_luan?: number;
}

export class CreateDatPhongDto {
  @IsInt()
  ma_phong?: number;

  @IsDateString()
  ngay_den?: string;

  @IsDateString()
  ngay_di?: string;

  @IsInt()
  @Min(1)
  so_luong_khach?: number;
}

export class UpdateDatPhongDto {
  @IsOptional()
  @IsDateString()
  ngay_den?: string;

  @IsOptional()
  @IsDateString()
  ngay_di?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  so_luong_khach?: number;
}

export class CapNhatNguoiDungDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @Matches(/^(0|\+84)[0-9]{9}$/)
  phone?: string;

  @IsOptional()
  @IsString()
  birth_day?: string; 

  @IsOptional()
  @IsBoolean()
  gender?: boolean;

  @IsOptional()
  @IsString()
  role?: string;
}

export class CreateNguoiDungDto {
  @IsString()
  @IsNotEmpty()
  name?: string;

  @IsEmail()
  email?: string;

  @IsString()
  @MinLength(6)
  pass_word?: string;

  @Matches(/^(0|\+84)[0-9]{9}$/)
  phone?: string;

  @IsOptional()
  @IsString()
  birth_day?: string;
  @IsOptional()
  @IsBoolean()
  gender?: boolean;

  @IsOptional()
  @IsString()
  role?: string; 
}

export class CreatePhongDto {
  @IsString()
  @IsNotEmpty()
  ten_phong?: string;

  @IsInt()
  @Min(1)
  khach?: number;

  @IsInt()
  @Min(1)
  phong_ngu?: number;

  @IsInt()
  @Min(1)
  giuong?: number;
  @IsInt()
  @Min(1)
  phong_tam?: number;

  @IsString()
  mo_ta?: string;

  @IsInt()
  @Min(0)
  gia_tien?: number;

  @IsOptional()
  @IsBoolean()
  may_giat?: boolean;
  @IsOptional()
  @IsBoolean()
  ban_la?: boolean;

  @IsOptional()
  @IsBoolean()
  tivi?: boolean;

  @IsOptional()
  @IsBoolean()
  dieu_hoa?: boolean;
  @IsOptional()
  @IsBoolean()
  wifi?: boolean;

  @IsOptional()
  @IsBoolean()
  bep?: boolean;

  @IsOptional()
  @IsBoolean()
  do_xe?: boolean;
   @IsOptional()
  @IsBoolean()
  ho_boi?: boolean;

  @IsOptional()
  @IsBoolean()
  ban_ui?: boolean;

  @IsInt()
  ma_vi_tri?: number;

  @IsOptional()
  @IsString()
  hinh_anh?: string;
}

export class UpdatePhongDto {
  @IsString()
  @IsNotEmpty()
  ten_phong?: string;

  @IsInt()
  @Min(1)
  khach?: number;

  @IsInt()
  @Min(1)
  phong_ngu?: number;

  @IsInt()
  @Min(1)
  giuong?: number;
  @IsInt()
  @Min(1)
  phong_tam?: number;

  @IsString()
  mo_ta?: string;

  @IsInt()
  @Min(0)
  gia_tien?: number;

  @IsOptional()
  @IsBoolean()
  may_giat?: boolean;
  @IsOptional()
  @IsBoolean()
  ban_la?: boolean;

  @IsOptional()
  @IsBoolean()
  tivi?: boolean;

  @IsOptional()
  @IsBoolean()
  dieu_hoa?: boolean;
  @IsOptional()
  @IsBoolean()
  wifi?: boolean;

  @IsOptional()
  @IsBoolean()
  bep?: boolean;

  @IsOptional()
  @IsBoolean()
  do_xe?: boolean;
   @IsOptional()
  @IsBoolean()
  ho_boi?: boolean;

  @IsOptional()
  @IsBoolean()
  ban_ui?: boolean;

  @IsInt()
  ma_vi_tri?: number;

  @IsOptional()
  @IsString()
  hinh_anh?: string;
}

export class CreateViTriDto {
  @IsString()
  @IsNotEmpty()
  ten_vi_tri?: string;

  @IsString()
  @IsNotEmpty()
  tinh_thanh?: string;

  @IsString()
  @IsNotEmpty()
  quoc_gia?: string;

  @IsOptional()
  @IsString()
  hinh_anh?: string;
}

export class UpdateViTriDto {
  @IsOptional()
  @IsString()
  ten_vi_tri?: string;

  @IsOptional()
  @IsString()
  tinh_thanh?: string;

  @IsOptional()
  @IsString()
  quoc_gia?: string;

  @IsOptional()
  @IsString()
  hinh_anh?: string;
}