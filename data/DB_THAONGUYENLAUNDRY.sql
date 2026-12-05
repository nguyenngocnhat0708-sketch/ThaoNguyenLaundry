create database ThaoNguyenLaundry;
go

use ThaoNguyenLaundry;
go
-- 1. BANG ANH
create table Anh (
    maAnh varchar(255) primary key,
    duongDan varchar(50),
    thoiGianLuu datetime,
    maTinhTrang varchar(10),
    maDoThua varchar(10)
);

-- 2. BANG TINH TRANG BAN DAU
create table TinhTrangBanDau (
    maTinhTrang varchar(10) primary key,
    moTaTinhTrang varchar(50),
    ngayGhiNhan datetime,
    xacNhanKhachHang bit,
    ghiChu varchar(50),
    ruiRo bit,
    loaiBatThuong varchar(50),
    nguoiGhiNhan varchar(50),
    maChiTiet varchar(10)
);

-- 3. BANG SO DO THUA
create table SoDoThua (
    maDoThua varchar(10) primary key,
    tenDo varchar(50),
    moTa varchar(50),
    thoiGianPhatHien datetime,
    viTriLuuGiu varchar(50),
    trangThai varchar(50),
    ghiChu varchar(50),
    maNhanVien varchar(10)
);

-- 4. BANG YEU CAU XAC NHAN MON
create table YeuCauXacNhanMon (
    maYC varchar(10) primary key,
    thoiGianNhan date,
    hieuLuc date,
    trangThai varchar(50),
    lyDo varchar(50),
    maNhanVien varchar(10),
    maDonHang varchar(10)
);

-- 5. BANG NHAN VIEN
create table NhanVien (
    maNhanVien varchar(10) primary key,
    maYC varchar(10),
    tenDangNhap varchar(50),
    matKhau varchar(50),
    hoTen varchar(50),
    soDienThoai varchar(50),
    emailNV varchar(50),
    trangThaiLamViec bit
);

-- 6. BANG CHI TIET DON HANG
create table ChiTietDonHang (
    maChiTiet varchar(10) primary key,
    tenMonDo varchar(50),
    loaiMonDo varchar(50),
    mauSac varchar(50),
    ghiChu varchar(50),
    donGia decimal(12,2),
    thanhTien decimal(12,2),
    trangThai varchar(50),
    maDichVu varchar(10),
    maDonHang varchar(10)
);

-- 7. BANG DICH VU
create table DichVu (
    maDichVu varchar(10) primary key,
    tenDichVu varchar(50),
    giaDichVu decimal(12,2)
);

-- 8. BANG DON HANG
create table DonHang (
    maDonHang varchar(10) primary key,
    ngayTiepNhan date,
    ngayHenTra date,
    khoiLuong int,
    tongTien decimal(12,2),
    trangThaiDon varchar(50),
    ghiChu varchar(50),
    maKhachHang varchar(10),
    maNhanVien varchar(10)
);

-- 9. BANG KHACH HANG
create table KhachHang (
    maKhachHang varchar(10) primary key,
    hoTen varchar(50),
    soDienThoai varchar(50),
    diaChi varchar(50)
);

-- 10. BANG THANH TOAN
create table ThanhToan (
    maThanhToan varchar(10) primary key,
    soTien decimal(12,2),
    ngayThanhToan datetime,
    phuongThuc varchar(50),
    trangThaiThanhToan bit,
    maNhanVien varchar(10),
    maDonHang varchar(10)
);

-- 11. BANG DON KHIEU NAI
create table DonKhieuNai (
    maKhieuNai varchar(10) primary key,
    ngayTao datetime,
    noiDung varchar(50),
    loaiKhieuNai varchar(50),
    ketQuaSoBo varchar(50),
    ghiChu varchar(50),
    trangThaiKhieuNai varchar(50),
    maDonHang varchar(10)
);

-- 12. BANG XU LY KHIEU NAI
create table XuLyKhieuNai (
    maXuLy varchar(10) primary key,
    chiPhi float,
    ghiChu varchar(50),
    thoiGianXuLy datetime,
    maKhieuNai varchar(10),
    maHinhThuc varchar(10)
);

-- 13. BANG XAC MINH KHIEU NAI
create table XacMinhKhieuNai (
    maXacMinh varchar(10) primary key,
    ketQua bit,
    ghiChu varchar(50),
    thoiGianXacMinh datetime,
    maKhieuNai varchar(10)
);

-- 14. BANG HINH THUC XU LY
create table HinhThucXuLy (
    maHinhThuc varchar(10) primary key,
    tenHinhThuc varchar(50)
);


-- BANG ANH
alter table Anh
add constraint FK_Anh_TinhTrang
foreign key (maTinhTrang)
references TinhTrangBanDau(maTinhTrang);

alter table Anh
add constraint FK_Anh_SoDoThua
foreign key (maDoThua)
references SoDoThua(maDoThua);


-- BANG TINH TRANG BAN DAU
alter table TinhTrangBanDau
add constraint FK_TinhTrangBanDau_ChiTietDonHang
foreign key (maChiTiet)
references ChiTietDonHang(maChiTiet);


-- BANG SO DO THUA

alter table SoDoThua
add constraint FK_SoDoThua_NhanVien
foreign key (maNhanVien)
references NhanVien(maNhanVien);


-- BANG YEU CAU XAC NHAN MON
alter table YeuCauXacNhanMon
add constraint FK_YeuCauXacNhanMon_NhanVien
foreign key (maNhanVien)
references NhanVien(maNhanVien);

alter table YeuCauXacNhanMon
add constraint FK_YeuCauXacNhanMon_DonHang
foreign key (maDonHang)
references DonHang(maDonHang);

-- BANG CHI TIET DON HANG
alter table ChiTietDonHang
add constraint FK_ChiTietDonHang_DichVu
foreign key (maDichVu)
references DichVu(maDichVu);

alter table ChiTietDonHang
add constraint FK_ChiTietDonHang_DonHang
foreign key (maDonHang)
references DonHang(maDonHang);


-- BANG DON HANG
alter table DonHang
add constraint FK_DonHang_KhachHang
foreign key (maKhachHang)
references KhachHang(maKhachHang);

alter table DonHang
add constraint FK_DonHang_NhanVien
foreign key (maNhanVien)
references NhanVien(maNhanVien);


-- BANG THANH TOAN
alter table ThanhToan
add constraint FK_ThanhToan_NhanVien
foreign key (maNhanVien)
references NhanVien(maNhanVien);

alter table ThanhToan
add constraint FK_ThanhToan_DonHang
foreign key (maDonHang)
references DonHang(maDonHang);


-- BANG DON KHIEU NAI
alter table DonKhieuNai
add constraint FK_DonKhieuNai_DonHang
foreign key (maDonHang)
references DonHang(maDonHang);


-- BANG XU LY KHIEU NAI
alter table XuLyKhieuNai
add constraint FK_XuLyKhieuNai_DonKhieuNai
foreign key (maKhieuNai)
references DonKhieuNai(maKhieuNai);

alter table XuLyKhieuNai
add constraint FK_XuLyKhieuNai_HinhThucXuLy
foreign key (maHinhThuc)
references HinhThucXuLy(maHinhThuc);


-- BANG XAC MINH KHIEU NAI
alter table XacMinhKhieuNai
add constraint FK_XacMinhKhieuNai_DonKhieuNai
foreign key (maKhieuNai)
references DonKhieuNai(maKhieuNai);
