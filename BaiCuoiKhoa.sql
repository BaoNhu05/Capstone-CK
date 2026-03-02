CREATE TABLE ViTri (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ten_vi_tri VARCHAR(255),
    tinh_thanh VARCHAR(255),
    quoc_gia INT,
    hinh_anh VARCHAR(255)
);

CREATE TABLE NguoiDung (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255),
    pass_word VARCHAR(255),
    phone VARCHAR(50),
    birth_day VARCHAR(50),
    gender VARCHAR(50),
    role VARCHAR(50)
);

CREATE TABLE Phong (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ten_phong VARCHAR(255),
    khach INT,
    phong_ngu INT,
    giuong INT,
    phong_tam INT,
    mo_ta VARCHAR(255),
    gia_tien INT,
    may_giat BOOLEAN,
    ban_la BOOLEAN,
    tivi BOOLEAN,
    dieu_hoa BOOLEAN,
    wifi BOOLEAN,
    bep BOOLEAN,
    do_xe BOOLEAN,
    ho_boi BOOLEAN,
    ban_ui BOOLEAN,
    hinh_anh VARCHAR(255),

    ma_vi_tri INT,

    CONSTRAINT fk_phong_vitri
        FOREIGN KEY (ma_vi_tri) REFERENCES ViTri(id)
);

CREATE TABLE DatPhong (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ma_phong INT,
    ngay_den DATETIME,
    ngay_di DATETIME,
    so_luong_khach INT,
    ma_nguoi_dat INT,

    CONSTRAINT fk_datphong_phong
        FOREIGN KEY (ma_phong) REFERENCES Phong(id),

    CONSTRAINT fk_datphong_nguoidung
        FOREIGN KEY (ma_nguoi_dat) REFERENCES NguoiDung(id)
);

CREATE TABLE BinhLuan (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ma_cong_viec INT,
    ma_nguoi_binh_luan INT,
    ngay_binh_luan DATETIME,
    noi_dung VARCHAR(255),
    sao_binh_luan INT,

    CONSTRAINT fk_binhluan_phong
        FOREIGN KEY (ma_cong_viec) REFERENCES Phong(id),

    CONSTRAINT fk_binhluan_nguoidung
        FOREIGN KEY (ma_nguoi_binh_luan) REFERENCES NguoiDung(id)
);


INSERT INTO ViTri (ten_vi_tri, tinh_thanh, quoc_gia, hinh_anh) VALUES
('Quận 1', 'TP Hồ Chí Minh', 84, 'q1.jpg'),
('Quận 3', 'TP Hồ Chí Minh', 84, 'q3.jpg'),
('Hoàn Kiếm', 'Hà Nội', 84, 'hoankiem.jpg');


INSERT INTO NguoiDung (name, email, pass_word, phone, birth_day, gender, role) VALUES
('Nguyễn Văn A', 'a@gmail.com', '123456', '0901111111', '1998-01-01', 'Nam', 'USER'),
('Trần Thị B', 'b@gmail.com', '123456', '0902222222', '1999-02-02', 'Nữ', 'USER'),
('Admin', 'admin@gmail.com', 'admin123', '0909999999', '1995-05-05', 'Nam', 'ADMIN');

INSERT INTO Phong (
    ten_phong, khach, phong_ngu, giuong, phong_tam, mo_ta, gia_tien,
    may_giat, ban_la, tivi, dieu_hoa, wifi, bep, do_xe, ho_boi, ban_ui,
    hinh_anh, ma_vi_tri
) VALUES
(
    'Phòng Studio Quận 1', 2, 1, 1, 1, 'Phòng đẹp trung tâm Q1', 500000,
    TRUE, TRUE, TRUE, TRUE, TRUE, TRUE, FALSE, FALSE, TRUE,
    'phong1.jpg', 1
),
(
    'Căn hộ Quận 3', 4, 2, 2, 1, 'Căn hộ rộng rãi', 800000,
    TRUE, FALSE, TRUE, TRUE, TRUE, TRUE, TRUE, FALSE, FALSE,
    'phong2.jpg', 2
),
(
    'Homestay Hoàn Kiếm', 6, 3, 3, 2, 'Gần hồ Hoàn Kiếm', 1200000,
    TRUE, TRUE, TRUE, TRUE, TRUE, TRUE, FALSE, TRUE, TRUE,
    'phong3.jpg', 3
);


INSERT INTO DatPhong (
    ma_phong, ngay_den, ngay_di, so_luong_khach, ma_nguoi_dat
) VALUES
(1, '2026-02-10 14:00:00', '2026-02-12 12:00:00', 2, 1),
(2, '2026-02-15 14:00:00', '2026-02-18 12:00:00', 4, 2),
(3, '2026-03-01 14:00:00', '2026-03-05 12:00:00', 5, 1);


INSERT INTO BinhLuan (
    ma_cong_viec, ma_nguoi_binh_luan, ngay_binh_luan, noi_dung, sao_binh_luan
) VALUES
(1, 2, '2026-02-13 10:00:00', 'Phòng sạch sẽ, vị trí đẹp', 5),
(2, 1, '2026-02-19 09:30:00', 'Phòng ổn, giá hợp lý', 4),
(3, 2, '2026-03-06 08:45:00', 'Rất thích, sẽ quay lại', 5);