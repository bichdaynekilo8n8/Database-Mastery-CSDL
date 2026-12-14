export const ntbb={
 "id": "ntbb",
 "title": "NTBB_5106 · Bán hàng",
 "description": "12 bảng · 11 khóa ngoại · Dữ liệu ban đầu đã ẩn danh, chưa cài trigger.",
 "erd": "KhachHang 1-N DonDatHang_HoaDon; NhanVien 1-N DonDatHang_HoaDon; DonDatHang_HoaDon 1-N ChiTietDonHang; SanPham 1-N ChiTietDonHang; NhaCungCap 1-N PhieuNhap; PhieuNhap 1-N ChiTietPhieuNhap; SanPham 1-N ChiTietPhieuNhap; KhuyenMai 1-N ChiTietKhuyenMai; SanPham 1-N ChiTietKhuyenMai; NhanVien 1-N NhanVien_CV; ChucVu 1-N NhanVien_CV",
 "tables": [
  {
   "name": "ChucVu",
   "columns": [
    "maCV",
    "tenCV"
   ],
   "rows": [
    [
     1,
     "Nhân viên bán hàng"
    ],
    [
     2,
     "Nhân viên kho"
    ],
    [
     3,
     "Nhân viên giao hàng"
    ],
    [
     4,
     "Quản lý viên"
    ]
   ]
  },
  {
   "name": "KhachHang",
   "columns": [
    "maKH",
    "tenKH",
    "soNha",
    "tenDuong",
    "tenPhuongXa",
    "tenQuanHuyen",
    "tenTinhThanhPho",
    "SDT",
    "Email",
    "SoDuTaiKhoan"
   ],
   "rows": [
    [
     "KH001",
     "Khách 1",
     "1",
     "Đường A",
     "Phường B",
     "Quận C",
     "Quảng Nam",
     "0000000001",
     "demo.kh1@gmail.com",
     150000.0
    ],
    [
     "KH002",
     "Khách 2",
     "1",
     "Đường A",
     "Phường B",
     "Quận C",
     "Nghệ An",
     "0000000002",
     "demo.kh2@gmail.com",
     200000.0
    ],
    [
     "KH003",
     "Khách 3",
     "1",
     "Đường A",
     "Phường B",
     "Quận C",
     "Đà Nẵng",
     "0000000003",
     "demo.kh3@gmail.com",
     0.0
    ],
    [
     "KH004",
     "Khách 4",
     "1",
     "Đường A",
     "Phường B",
     "Quận C",
     "Nghệ An",
     "0000000004",
     "demo.kh4@gmail.com",
     50000.0
    ],
    [
     "KH005",
     "Khách 5",
     "1",
     "Đường A",
     "Phường B",
     "Quận C",
     "Đà Nẵng",
     "0000000005",
     "demo.kh5@gmail.com",
     300000.0
    ],
    [
     "KH006",
     "Khách 6",
     "1",
     "Đường A",
     "Phường B",
     "Quận C",
     "Hà Tĩnh",
     "0000000006",
     "demo.kh6@gmail.com",
     100000.0
    ],
    [
     "KH007",
     "Khách 7",
     "1",
     "Đường A",
     "Phường B",
     "Quận C",
     "Đà Nẵng",
     "0000000007",
     "demo.kh7@gmail.com",
     75000.0
    ],
    [
     "KH008",
     "Khách 8",
     "1",
     "Đường A",
     "Phường B",
     "Quận C",
     "Thành phố Huế",
     "0000000008",
     "demo.kh8@gmail.com",
     120000.0
    ],
    [
     "KH009",
     "Khách 9",
     "1",
     "Đường A",
     "Phường B",
     "Quận C",
     "Thành phố Huế",
     "0000000009",
     "demo.kh9@gmail.com",
     0.0
    ],
    [
     "KH010",
     "Khách 10",
     "1",
     "Đường A",
     "Phường B",
     "Quận C",
     "Nghệ An",
     "0000000010",
     "demo.kh10@gmail.com",
     500000.0
    ]
   ]
  },
  {
   "name": "NhanVien",
   "columns": [
    "maNV",
    "tenNV",
    "SDT",
    "Email",
    "gioiTinh",
    "DoB",
    "Salary"
   ],
   "rows": [
    [
     "NV001",
     "Nhân viên 1",
     "0000000101",
     "demo.nv1@gmail.com",
     "M",
     "19950101",
     8500000.0
    ],
    [
     "NV002",
     "Nhân viên 2",
     "0000000102",
     "demo.nv2@gmail.com",
     "M",
     "19950102",
     9000000.0
    ],
    [
     "NV003",
     "Nhân viên 3",
     "0000000103",
     "demo.nv3@gmail.com",
     "M",
     "19950103",
     8200000.0
    ],
    [
     "NV004",
     "Nhân viên 4",
     "0000000104",
     "demo.nv4@gmail.com",
     "M",
     "19950104",
     7800000.0
    ],
    [
     "NV005",
     "Nhân viên 5",
     "0000000105",
     "demo.nv5@gmail.com",
     "M",
     "19950105",
     9500000.0
    ],
    [
     "NV006",
     "Nhân viên 6",
     "0000000106",
     "demo.nv6@gmail.com",
     "M",
     "19950106",
     8000000.0
    ],
    [
     "NV007",
     "Nhân viên 7",
     "0000000107",
     "demo.nv7@gmail.com",
     "M",
     "19950107",
     8700000.0
    ],
    [
     "NV008",
     "Nhân viên 8",
     "0000000108",
     "demo.nv8@gmail.com",
     "M",
     "19950108",
     8100000.0
    ],
    [
     "NV009",
     "Nhân viên 9",
     "0000000109",
     "demo.nv9@gmail.com",
     "F",
     "19950109",
     8800000.0
    ],
    [
     "NV010",
     "Nhân viên 10",
     "0000000110",
     "demo.nv10@gmail.com",
     "M",
     "19950110",
     7900000.0
    ]
   ]
  },
  {
   "name": "NhaCungCap",
   "columns": [
    "maNCC",
    "tenNCC",
    "diaChiNCC",
    "SDT",
    "nhanvienLienHe"
   ],
   "rows": [
    [
     "NCC001",
     "Nhà cung cấp 1",
     "Đà Nẵng",
     null,
     null
    ],
    [
     "NCC002",
     "Nhà cung cấp 2",
     "Đà Nẵng",
     null,
     null
    ],
    [
     "NCC003",
     "Nhà cung cấp 3",
     "TP Hồ Chí Minh",
     null,
     null
    ],
    [
     "NCC004",
     "Nhà cung cấp 4",
     "Quảng Nam",
     null,
     null
    ],
    [
     "NCC005",
     "Nhà cung cấp 5",
     "Đà Nẵng",
     null,
     null
    ],
    [
     "NCC006",
     "Nhà cung cấp 6",
     "TP Hồ Chí Minh",
     null,
     null
    ],
    [
     "NCC007",
     "Nhà cung cấp 7",
     "Quảng Nam",
     null,
     null
    ],
    [
     "NCC008",
     "Nhà cung cấp 8",
     "Đà Nẵng",
     null,
     null
    ],
    [
     "NCC009",
     "Nhà cung cấp 9",
     "TP Hồ Chí Minh",
     null,
     null
    ],
    [
     "NCC010",
     "Nhà cung cấp 10",
     "Quảng Nam",
     null,
     null
    ]
   ]
  },
  {
   "name": "SanPham",
   "columns": [
    "maSP",
    "tenSP",
    "donGiaBan",
    "SoLuongHienCon",
    "soLuongCanDuoi"
   ],
   "rows": [
    [
     "SP106001",
     "Bàn phím cơ",
     120000.0,
     100.0,
     10.0
    ],
    [
     "SP106002",
     "Chuột không dây",
     85000.0,
     150.0,
     15.0
    ],
    [
     "SP106003",
     "Tai nghe có dây",
     45000.0,
     200.0,
     20.0
    ],
    [
     "SP106004",
     "USB 32GB",
     30000.0,
     0.0,
     10.0
    ],
    [
     "SP106005",
     "Webcam Full HD",
     260000.0,
     5.0,
     5.0
    ],
    [
     "SP106006",
     "Ổ cứng SSD 1TB",
     550000.0,
     25.0,
     5.0
    ],
    [
     "SP106007",
     "Lót chuột",
     500000.0,
     10.0,
     20.0
    ],
    [
     "SP106008",
     "Cáp Type-C",
     550000.0,
     25.0,
     25.0
    ],
    [
     "SP106009",
     "Màn hình 24 inch",
     2350000.0,
     18.0,
     3.0
    ],
    [
     "SP106010",
     "Đế tản nhiệt laptop",
     2000000.0,
     40.0,
     5.0
    ]
   ]
  },
  {
   "name": "DonDatHang_HoaDon",
   "columns": [
    "maDH",
    "maKH",
    "maNV",
    "ngayTaoDH",
    "diaChiGiaoHang",
    "SDTGiaoHang",
    "maHoaDonDienTu",
    "ngayThanhToan",
    "ngayGiaoHang",
    "trangThaiDonHang",
    "trangThaiGiaoHang"
   ],
   "rows": [
    [
     "NTB001",
     "KH001",
     "NV001",
     "20250601",
     "Địa chỉ mẫu",
     "0000000001",
     "HDNTB001",
     "20250602",
     "20250605",
     "Đã giao",
     "BT"
    ],
    [
     "NTB002",
     "KH001",
     "NV001",
     "20250608",
     "Địa chỉ mẫu",
     "0000000001",
     "HDNTB002",
     "20250609",
     "20250612",
     "Đã giao",
     "BT"
    ],
    [
     "NTB003",
     "KH002",
     "NV001",
     "20251229",
     "Địa chỉ mẫu",
     "0000000002",
     "HDNTB003",
     "20260102",
     "20260104",
     "Đã giao",
     "BT"
    ],
    [
     "NTB004",
     "KH003",
     "NV002",
     "20250620",
     "Địa chỉ mẫu",
     "0000000003",
     "HDNTB004",
     "20250621",
     "20250624",
     "Đã giao",
     "BT"
    ],
    [
     "NTB005",
     "KH004",
     "NV003",
     "20250702",
     "Địa chỉ mẫu",
     "0000000004",
     "HDNTB005",
     "20250703",
     "20250706",
     "Đã giao",
     "BT"
    ],
    [
     "NTB006",
     "KH005",
     "NV004",
     "20250710",
     "Địa chỉ mẫu",
     "0000000005",
     null,
     null,
     null,
     "Chờ duyệt",
     "BT"
    ],
    [
     "NTB007",
     "KH006",
     "NV005",
     "20251015",
     "Địa chỉ mẫu",
     "0000000006",
     null,
     null,
     null,
     "Chờ duyệt",
     "BT"
    ],
    [
     "NTB008",
     "KH007",
     "NV006",
     "20250721",
     "Địa chỉ mẫu",
     "0000000007",
     null,
     null,
     null,
     "Chờ duyệt",
     "BT"
    ],
    [
     "NTB009",
     "KH008",
     "NV007",
     "20250728",
     "Địa chỉ mẫu",
     "0000000008",
     null,
     null,
     null,
     "Chờ duyệt",
     "BT"
    ],
    [
     "NTB010",
     "KH009",
     "NV008",
     "20251004",
     "Địa chỉ mẫu",
     "0000000009",
     null,
     null,
     null,
     "Chờ duyệt",
     "BT"
    ]
   ]
  },
  {
   "name": "ChiTietDonHang",
   "columns": [
    "maDH",
    "maSP",
    "soLuongDat",
    "donGia"
   ],
   "rows": [
    [
     "NTB001",
     "SP106001",
     2.0,
     120000.0
    ],
    [
     "NTB001",
     "SP106002",
     1.0,
     85000.0
    ],
    [
     "NTB002",
     "SP106001",
     1.0,
     120000.0
    ],
    [
     "NTB003",
     "SP106003",
     7.0,
     45000.0
    ],
    [
     "NTB004",
     "SP106001",
     4.0,
     120000.0
    ],
    [
     "NTB005",
     "SP106004",
     2.0,
     30000.0
    ],
    [
     "NTB006",
     "SP106005",
     1.0,
     260000.0
    ],
    [
     "NTB007",
     "SP106006",
     2.0,
     550000.0
    ],
    [
     "NTB008",
     "SP106007",
     1.0,
     500000.0
    ],
    [
     "NTB009",
     "SP106008",
     3.0,
     550000.0
    ]
   ]
  },
  {
   "name": "PhieuNhap",
   "columns": [
    "maPN",
    "maNCC",
    "ngayNhapHang"
   ],
   "rows": [
    [
     "PN510001",
     "NCC001",
     "20250105"
    ],
    [
     "PN510002",
     "NCC002",
     "20250112"
    ],
    [
     "PN510003",
     "NCC003",
     "20250120"
    ],
    [
     "PN510004",
     "NCC004",
     "20250202"
    ],
    [
     "PN510005",
     "NCC001",
     "20250210"
    ],
    [
     "PN510006",
     "NCC006",
     "20250218"
    ],
    [
     "PN510007",
     "NCC007",
     "20250225"
    ],
    [
     "PN510008",
     "NCC008",
     "20250303"
    ],
    [
     "PN510009",
     "NCC001",
     "20250311"
    ],
    [
     "PN510010",
     "NCC001",
     "20250319"
    ]
   ]
  },
  {
   "name": "ChiTietPhieuNhap",
   "columns": [
    "maPN",
    "maSP",
    "soLuongNhap",
    "giaNhap"
   ],
   "rows": [
    [
     "PN510001",
     "SP106001",
     10.0,
     70000.0
    ],
    [
     "PN510001",
     "SP106002",
     12.0,
     45000.0
    ],
    [
     "PN510002",
     "SP106001",
     5.0,
     70000.0
    ],
    [
     "PN510003",
     "SP106003",
     20.0,
     22000.0
    ],
    [
     "PN510004",
     "SP106002",
     8.0,
     45000.0
    ],
    [
     "PN510005",
     "SP106004",
     15.0,
     15000.0
    ],
    [
     "PN510006",
     "SP106005",
     3.0,
     180000.0
    ],
    [
     "PN510007",
     "SP106006",
     4.0,
     400000.0
    ],
    [
     "PN510008",
     "SP106007",
     6.0,
     35000.0
    ],
    [
     "PN510009",
     "SP106008",
     20.0,
     25000.0
    ]
   ]
  },
  {
   "name": "KhuyenMai",
   "columns": [
    "maKM",
    "tenKM",
    "ngayBatDau",
    "ngayKetThuc",
    "GiamGia"
   ],
   "rows": [
    [
     1,
     "Khuyến mãi đầu năm",
     "20250101",
     "20250131",
     5.0
    ],
    [
     2,
     "Ưu đãi tháng 2",
     "20250201",
     "20250228",
     8.0
    ],
    [
     3,
     "Khuyến mãi tháng 3",
     "20250301",
     "20250331",
     10.0
    ],
    [
     4,
     "Ưu đãi mùa hè",
     "20250401",
     "20250430",
     7.0
    ],
    [
     5,
     "Ngày hội công nghệ",
     "20250501",
     "20250531",
     12.0
    ],
    [
     6,
     "Ưu đãi tháng 6",
     "20250601",
     "20250630",
     6.0
    ],
    [
     7,
     "Khuyến mãi tháng 7",
     "20250701",
     "20250731",
     9.0
    ],
    [
     8,
     "Ưu đãi tựu trường",
     "20250801",
     "20250831",
     10.0
    ],
    [
     9,
     "Khuyến mãi tháng 9",
     "20250901",
     "20250930",
     5.0
    ],
    [
     10,
     "Ưu đãi cuối năm",
     "20251001",
     "20251231",
     15.0
    ]
   ]
  },
  {
   "name": "ChiTietKhuyenMai",
   "columns": [
    "maKM",
    "maSP"
   ],
   "rows": [
    [
     1.0,
     "SP106001"
    ],
    [
     1.0,
     "SP106002"
    ],
    [
     2.0,
     "SP106003"
    ],
    [
     3.0,
     "SP106004"
    ],
    [
     4.0,
     "SP106005"
    ],
    [
     5.0,
     "SP106006"
    ],
    [
     6.0,
     "SP106007"
    ],
    [
     7.0,
     "SP106008"
    ],
    [
     8.0,
     "SP106009"
    ],
    [
     9.0,
     "SP106006"
    ]
   ]
  },
  {
   "name": "NhanVien_CV",
   "columns": [
    "maNV",
    "maCV",
    "viTriThu"
   ],
   "rows": [
    [
     "NV001",
     1.0,
     1.0
    ],
    [
     "NV002",
     2.0,
     1.0
    ],
    [
     "NV003",
     3.0,
     1.0
    ],
    [
     "NV004",
     4.0,
     1.0
    ],
    [
     "NV005",
     1.0,
     1.0
    ],
    [
     "NV006",
     2.0,
     1.0
    ],
    [
     "NV007",
     3.0,
     1.0
    ],
    [
     "NV008",
     4.0,
     1.0
    ],
    [
     "NV009",
     1.0,
     1.0
    ],
    [
     "NV001",
     2.0,
     2.0
    ]
   ]
  }
 ],
 "sql": "-- NTBB_5106 | Chạy trong CSDL thực hành trống trên SQL Server.\nCREATE TABLE dbo.KhachHang\n(\n    maKH             VARCHAR(20)   NOT NULL,\n    tenKH            NVARCHAR(60)  NOT NULL,\n    soNha            NVARCHAR(30)  NOT NULL,\n    tenDuong         NVARCHAR(80)  NOT NULL,\n    tenPhuongXa      NVARCHAR(60)  NOT NULL,\n    tenQuanHuyen     NVARCHAR(60)  NOT NULL,\n    tenTinhThanhPho  NVARCHAR(30)  NOT NULL CONSTRAINT DF_KH_TinhThanh DEFAULT (N'Đà Nẵng'),\n    SDT              VARCHAR(11)   NOT NULL,\n    Email            VARCHAR(100)  NOT NULL,\n    SoDuTaiKhoan     MONEY         NOT NULL CONSTRAINT DF_KH_SoDu DEFAULT (0),\n    CONSTRAINT PK_KhachHang PRIMARY KEY (maKH)\n)\nGO\nCREATE TABLE dbo.NhanVien\n(\n    maNV           VARCHAR(20)   NOT NULL,\n    tenNV          NVARCHAR(60)  NOT NULL,\n    SDT            VARCHAR(11)   NOT NULL,\n    Email          VARCHAR(100)  NOT NULL,\n    gioiTinh       CHAR(1)       NOT NULL CONSTRAINT DF_NV_GioiTinh DEFAULT ('F'),\n    DoB            DATE          NOT NULL,\n    Salary         MONEY         NOT NULL CONSTRAINT DF_NV_Salary DEFAULT (0),\n    CONSTRAINT PK_NhanVien PRIMARY KEY (maNV)\n)\nGO\nCREATE TABLE dbo.NhaCungCap\n(\n    maNCC           VARCHAR(20)    NOT NULL,\n    tenNCC          NVARCHAR(80)   NOT NULL,\n    diaChiNCC       NVARCHAR(30)   NOT NULL CONSTRAINT DF_NCC_DiaChi DEFAULT (N'Đà Nẵng'),\n    SDT             VARCHAR(11)    NULL,\n    nhanvienLienHe  NVARCHAR(60)   NULL,\n    CONSTRAINT PK_NhaCungCap PRIMARY KEY (maNCC)\n)\nGO\nCREATE TABLE dbo.SanPham\n(\n    maSP              VARCHAR(20)  NOT NULL,\n    tenSP             NVARCHAR(80) NOT NULL,\n    donGiaBan         MONEY        NOT NULL,\n    SoLuongHienCon    BIGINT       NOT NULL CONSTRAINT DF_SP_SoLuong DEFAULT (0),\n    soLuongCanDuoi    SMALLINT     NOT NULL CONSTRAINT DF_SP_MucDatHang DEFAULT (0),\n    CONSTRAINT PK_SanPham PRIMARY KEY (maSP)\n)\nGO\nCREATE TABLE dbo.DonDatHang_HoaDon\n(\n    maDH                 VARCHAR(20)  NOT NULL,\n    maKH                 VARCHAR(20)  NOT NULL,\n    maNV                 VARCHAR(20)  NOT NULL,\n    ngayTaoDH            DATE         NOT NULL,\n    diaChiGiaoHang       NVARCHAR(150) NOT NULL,\n    SDTGiaoHang          VARCHAR(11)  NOT NULL,\n    maHoaDonDienTu       VARCHAR(30)  NULL,\n    ngayThanhToan        DATE         NULL,\n    ngayGiaoHang         DATE         NULL,\n    trangThaiDonHang     NVARCHAR(50) NOT NULL CONSTRAINT DF_DH_TrangThai DEFAULT (N'Chờ duyệt'),\n    trangThaiGiaoHang    CHAR(2)      NOT NULL CONSTRAINT DF_DH_TrangThaiGiao DEFAULT ('BT'),\n    CONSTRAINT PK_DonDatHang_HoaDon PRIMARY KEY (maDH)\n)\nGO\nCREATE TABLE dbo.ChiTietDonHang\n(\n    maDH           VARCHAR(20) NOT NULL,\n    maSP           VARCHAR(20) NOT NULL,\n    soLuongDat     INT         NOT NULL,\n    donGia         MONEY       NOT NULL,\n    CONSTRAINT PK_ChiTietDonHang PRIMARY KEY (maDH, maSP)\n)\nGO\nCREATE TABLE dbo.PhieuNhap\n(\n    maPN          VARCHAR(20) NOT NULL,\n    maNCC         VARCHAR(20) NOT NULL,\n    ngayNhapHang  DATE        NOT NULL,\n    CONSTRAINT PK_PhieuNhap PRIMARY KEY (maPN)\n)\nGO\nCREATE TABLE dbo.ChiTietPhieuNhap\n(\n    maPN        VARCHAR(20) NOT NULL,\n    maSP        VARCHAR(20) NOT NULL,\n    soLuongNhap INT         NOT NULL,\n    giaNhap     MONEY       NOT NULL,\n    CONSTRAINT PK_ChiTietPhieuNhap PRIMARY KEY (maPN, maSP)\n)\nGO\nCREATE TABLE dbo.KhuyenMai\n(\n    maKM          INT           IDENTITY(1,1) NOT NULL,\n    tenKM         NVARCHAR(100) NOT NULL,\n    ngayBatDau    DATE          NOT NULL,\n    ngayKetThuc   DATE          NOT NULL,\n    GiamGia       DECIMAL(5,2)  NOT NULL CONSTRAINT DF_KM_GiamGia DEFAULT (0),\n    CONSTRAINT PK_KhuyenMai PRIMARY KEY (maKM),\n    CONSTRAINT CK_KM_Ngay CHECK (ngayKetThuc >= ngayBatDau),\n    CONSTRAINT CK_KM_GiamGia CHECK (GiamGia >= 0 AND GiamGia <= 100)\n)\nGO\nCREATE TABLE dbo.ChiTietKhuyenMai\n(\n    maKM INT         NOT NULL,\n    maSP VARCHAR(20) NOT NULL,\n    CONSTRAINT PK_ChiTietKhuyenMai PRIMARY KEY (maKM, maSP)\n)\nGO\nCREATE TABLE dbo.ChucVu\n(\n    maCV   INT          IDENTITY(1,1) NOT NULL,\n    tenCV  NVARCHAR(50) NOT NULL,\n    CONSTRAINT PK_ChucVu PRIMARY KEY (maCV),\n    CONSTRAINT UQ_ChucVu_Ten UNIQUE (tenCV),\n    CONSTRAINT CK_ChucVu_Ten CHECK\n    (\n        tenCV IN (N'Nhân viên bán hàng', N'Nhân viên kho',\n                  N'Nhân viên giao hàng', N'Quản lý viên')\n    )\n)\nGO\nCREATE TABLE dbo.NhanVien_CV\n(\n    maNV VARCHAR(20) NOT NULL,\n    maCV INT NOT NULL CONSTRAINT DF_NVCV_ChucVu DEFAULT (1),\n    viTriThu TINYINT NOT NULL CONSTRAINT DF_NVCV_ViTri DEFAULT (1),\n    CONSTRAINT PK_NhanVien_CV PRIMARY KEY (maNV, maCV),\n    CONSTRAINT CK_NVCV_ViTri CHECK (viTriThu IN (1, 2)),\n    CONSTRAINT UQ_NVCV_NhanVien_ViTri UNIQUE (maNV, viTriThu)\n)\nGO\nALTER TABLE dbo.KhachHang ADD CONSTRAINT UQ_KH_Email UNIQUE (Email)\nGO\nALTER TABLE dbo.NhanVien ADD CONSTRAINT UQ_NV_Email UNIQUE (Email)\nGO\nALTER TABLE dbo.KhachHang ADD CONSTRAINT CK_KH_Email CHECK\n(\n    LEFT(Email, 1) COLLATE Latin1_General_BIN2 LIKE '[A-Za-z0-9]'\n    AND LEN(Email) - LEN(REPLACE(Email, '@', '')) = 1\n    AND Email NOT LIKE '% %'\n    AND (\n        LOWER(RIGHT(Email, LEN('@gmail.com'))) = '@gmail.com'\n        OR LOWER(RIGHT(Email, LEN('@yahoo.com'))) = '@yahoo.com'\n        OR LOWER(RIGHT(Email, LEN('@ute.udn.vn'))) = '@ute.udn.vn' OR LOWER(RIGHT(Email, LEN('@sv.ute.udn.vn'))) = '@sv.ute.udn.vn'\n    )\n)\nGO\nALTER TABLE dbo.NhanVien ADD CONSTRAINT CK_NV_Email CHECK\n(\n    LEFT(Email, 1) COLLATE Latin1_General_BIN2 LIKE '[A-Za-z0-9]'\n    AND LEN(Email) - LEN(REPLACE(Email, '@', '')) = 1\n    AND Email NOT LIKE '% %'\n    AND (\n        LOWER(RIGHT(Email, LEN('@gmail.com'))) = '@gmail.com'\n        OR LOWER(RIGHT(Email, LEN('@yahoo.com'))) = '@yahoo.com'\n        OR LOWER(RIGHT(Email, LEN('@ute.udn.vn'))) = '@ute.udn.vn' OR LOWER(RIGHT(Email, LEN('@sv.ute.udn.vn'))) = '@sv.ute.udn.vn'\n    )\n)\nGO\nALTER TABLE dbo.KhachHang ADD CONSTRAINT UQ_KH_SDT UNIQUE (SDT)\nGO\nALTER TABLE dbo.NhanVien ADD CONSTRAINT UQ_NV_SDT UNIQUE (SDT)\nGO\nALTER TABLE dbo.KhachHang ADD CONSTRAINT CK_KH_SDT CHECK\n(\n    DATALENGTH(SDT) IN (10, 11)\n    AND SDT COLLATE Latin1_General_BIN2 NOT LIKE '%[^0-9]%'\n)\nGO\nALTER TABLE dbo.NhanVien ADD CONSTRAINT CK_NV_SDT CHECK\n(\n    DATALENGTH(SDT) IN (10, 11)\n    AND SDT COLLATE Latin1_General_BIN2 NOT LIKE '%[^0-9]%'\n)\nGO\nALTER TABLE dbo.NhanVien ADD CONSTRAINT CK_NV_Du18Tuoi CHECK\n(\n    DoB <= DATEADD(YEAR, -18, CONVERT(DATE, GETDATE()))\n)\nGO\nALTER TABLE dbo.NhanVien ADD CONSTRAINT CK_NV_GioiTinh CHECK\n(\n    gioiTinh IN ('F', 'M')\n)\nGO\nALTER TABLE dbo.DonDatHang_HoaDon ADD CONSTRAINT CK_DH_TrangThai CHECK\n(\n    trangThaiDonHang IN\n    (\n        N'Chờ duyệt',\n        N'Đã duyệt – Đang đóng gói',\n        N'Đang giao',\n        N'Đã giao'\n    )\n)\nGO\nALTER TABLE dbo.DonDatHang_HoaDon ADD CONSTRAINT CK_DH_NgayTao CHECK\n(\n    ngayTaoDH < CONVERT(DATE, GETDATE())\n)\nGO\nALTER TABLE dbo.DonDatHang_HoaDon ADD CONSTRAINT CK_DH_NgayHoaDon CHECK\n(\n    ngayThanhToan IS NULL\n    OR (ngayThanhToan > ngayTaoDH AND ngayThanhToan < CONVERT(DATE, GETDATE()))\n)\nGO\nALTER TABLE dbo.DonDatHang_HoaDon ADD CONSTRAINT CK_DH_NgayGiao CHECK\n(\n    ngayGiaoHang IS NULL\n    OR (ngayThanhToan IS NOT NULL\n        AND ngayGiaoHang > ngayThanhToan\n        AND ngayGiaoHang < CONVERT(DATE, GETDATE()))\n)\nGO\nALTER TABLE dbo.DonDatHang_HoaDon ADD CONSTRAINT CK_DH_TrangThaiGiao CHECK\n(\n    trangThaiGiaoHang IN ('BT', 'ER', 'LL')\n)\nGO\nALTER TABLE dbo.KhachHang ADD CONSTRAINT CK_KH_TinhThanh CHECK\n(\n    tenTinhThanhPho IN (N'Đà Nẵng', N'TP Hồ Chí Minh', N'Quảng Nam', N'Nghệ An', N'Hà Tĩnh', N'Thành phố Huế')\n)\nGO\nALTER TABLE dbo.NhaCungCap ADD CONSTRAINT CK_NCC_DiaChi CHECK\n(\n    diaChiNCC IN (N'Đà Nẵng', N'TP Hồ Chí Minh', N'Quảng Nam')\n)\nGO\nALTER TABLE dbo.KhachHang ADD CONSTRAINT CK_KH_SoDu CHECK (SoDuTaiKhoan >= 0)\nGO\nALTER TABLE dbo.NhanVien ADD CONSTRAINT CK_NV_Luong CHECK (Salary >= 0)\nGO\nALTER TABLE dbo.ChiTietDonHang ADD CONSTRAINT CK_CTDH_SoLuong CHECK (soLuongDat >= 0)\nGO\nALTER TABLE dbo.ChiTietDonHang ADD CONSTRAINT CK_CTDH_DonGia CHECK (donGia >= 0)\nGO\nALTER TABLE dbo.SanPham ADD CONSTRAINT CK_SP_TonKho CHECK (SoLuongHienCon >= 0)\nGO\nALTER TABLE dbo.SanPham ADD CONSTRAINT CK_SP_DonGia CHECK (donGiaBan >= 0)\nGO\nALTER TABLE dbo.SanPham ADD CONSTRAINT CK_SP_MucDatHang CHECK (soLuongCanDuoi >= 0)\nGO\nALTER TABLE dbo.ChiTietPhieuNhap ADD CONSTRAINT CK_CTPN_SoLuong CHECK (soLuongNhap >= 0)\nGO\nALTER TABLE dbo.ChiTietPhieuNhap ADD CONSTRAINT CK_CTPN_GiaNhap CHECK (giaNhap >= 0)\nGO\nALTER TABLE dbo.DonDatHang_HoaDon ADD CONSTRAINT FK_DH_KhachHang\n    FOREIGN KEY (maKH) REFERENCES dbo.KhachHang(maKH)\n    ON DELETE CASCADE\n    ON UPDATE CASCADE\nGO\nALTER TABLE dbo.DonDatHang_HoaDon ADD CONSTRAINT FK_DH_NhanVien\n    FOREIGN KEY (maNV) REFERENCES dbo.NhanVien(maNV)\n    ON DELETE CASCADE\n    ON UPDATE CASCADE\nGO\nALTER TABLE dbo.ChiTietDonHang ADD CONSTRAINT FK_CTDH_DonHang\n    FOREIGN KEY (maDH) REFERENCES dbo.DonDatHang_HoaDon(maDH)\n    ON DELETE CASCADE\n    ON UPDATE CASCADE\nGO\nALTER TABLE dbo.ChiTietDonHang ADD CONSTRAINT FK_CTDH_SanPham\n    FOREIGN KEY (maSP) REFERENCES dbo.SanPham(maSP)\n    ON DELETE CASCADE\n    ON UPDATE CASCADE\nGO\nALTER TABLE dbo.PhieuNhap ADD CONSTRAINT FK_PN_NhaCungCap\n    FOREIGN KEY (maNCC) REFERENCES dbo.NhaCungCap(maNCC)\n    ON DELETE CASCADE\n    ON UPDATE CASCADE\nGO\nALTER TABLE dbo.ChiTietPhieuNhap ADD CONSTRAINT FK_CTPN_PhieuNhap\n    FOREIGN KEY (maPN) REFERENCES dbo.PhieuNhap(maPN)\n    ON DELETE CASCADE\n    ON UPDATE CASCADE\nGO\nALTER TABLE dbo.ChiTietPhieuNhap ADD CONSTRAINT FK_CTPN_SanPham\n    FOREIGN KEY (maSP) REFERENCES dbo.SanPham(maSP)\n    ON DELETE CASCADE\n    ON UPDATE CASCADE\nGO\nALTER TABLE dbo.ChiTietKhuyenMai ADD CONSTRAINT FK_CTKM_KhuyenMai\n    FOREIGN KEY (maKM) REFERENCES dbo.KhuyenMai(maKM)\n    ON DELETE CASCADE\n    ON UPDATE CASCADE\nGO\nALTER TABLE dbo.ChiTietKhuyenMai ADD CONSTRAINT FK_CTKM_SanPham\n    FOREIGN KEY (maSP) REFERENCES dbo.SanPham(maSP)\n    ON DELETE CASCADE\n    ON UPDATE CASCADE\nGO\nALTER TABLE dbo.NhanVien_CV ADD CONSTRAINT FK_NVCV_NhanVien\n    FOREIGN KEY (maNV) REFERENCES dbo.NhanVien(maNV)\n    ON DELETE CASCADE\n    ON UPDATE CASCADE\nGO\nALTER TABLE dbo.NhanVien_CV ADD CONSTRAINT FK_NVCV_ChucVu\n    FOREIGN KEY (maCV) REFERENCES dbo.ChucVu(maCV)\n    ON DELETE CASCADE\n    ON UPDATE CASCADE\nGO\nINSERT INTO dbo.ChucVu (tenCV) VALUES\n(N'Nhân viên bán hàng'),\n(N'Nhân viên kho'),\n(N'Nhân viên giao hàng'),\n(N'Quản lý viên');\nGO\nINSERT INTO dbo.KhachHang (maKH, tenKH, soNha, tenDuong, tenPhuongXa, tenQuanHuyen, tenTinhThanhPho, SDT, Email, SoDuTaiKhoan) VALUES\n('KH001', N'Khách 1', N'1', N'Đường A', N'Phường B', N'Quận C', N'Quảng Nam', '0000000001', 'demo.kh1@gmail.com', 150000),\n('KH002', N'Khách 2', N'1', N'Đường A', N'Phường B', N'Quận C', N'Nghệ An', '0000000002', 'demo.kh2@gmail.com', 200000),\n('KH003', N'Khách 3', N'1', N'Đường A', N'Phường B', N'Quận C', N'Đà Nẵng', '0000000003', 'demo.kh3@gmail.com', 0),\n('KH004', N'Khách 4', N'1', N'Đường A', N'Phường B', N'Quận C', N'Nghệ An', '0000000004', 'demo.kh4@gmail.com', 50000),\n('KH005', N'Khách 5', N'1', N'Đường A', N'Phường B', N'Quận C', N'Đà Nẵng', '0000000005', 'demo.kh5@gmail.com', 300000),\n('KH006', N'Khách 6', N'1', N'Đường A', N'Phường B', N'Quận C', N'Hà Tĩnh', '0000000006', 'demo.kh6@gmail.com', 100000),\n('KH007', N'Khách 7', N'1', N'Đường A', N'Phường B', N'Quận C', N'Đà Nẵng', '0000000007', 'demo.kh7@gmail.com', 75000),\n('KH008', N'Khách 8', N'1', N'Đường A', N'Phường B', N'Quận C', N'Thành phố Huế', '0000000008', 'demo.kh8@gmail.com', 120000),\n('KH009', N'Khách 9', N'1', N'Đường A', N'Phường B', N'Quận C', N'Thành phố Huế', '0000000009', 'demo.kh9@gmail.com', 0),\n('KH010', N'Khách 10', N'1', N'Đường A', N'Phường B', N'Quận C', N'Nghệ An', '0000000010', 'demo.kh10@gmail.com', 500000);\nGO\nINSERT INTO dbo.NhanVien (maNV, tenNV, SDT, Email, gioiTinh, DoB, Salary) VALUES\n('NV001', N'Nhân viên 1', '0000000101', 'demo.nv1@gmail.com', 'M', '19950101', 8500000),\n('NV002', N'Nhân viên 2', '0000000102', 'demo.nv2@gmail.com', 'M', '19950102', 9000000),\n('NV003', N'Nhân viên 3', '0000000103', 'demo.nv3@gmail.com', 'M', '19950103', 8200000),\n('NV004', N'Nhân viên 4', '0000000104', 'demo.nv4@gmail.com', 'M', '19950104', 7800000),\n('NV005', N'Nhân viên 5', '0000000105', 'demo.nv5@gmail.com', 'M', '19950105', 9500000),\n('NV006', N'Nhân viên 6', '0000000106', 'demo.nv6@gmail.com', 'M', '19950106', 8000000),\n('NV007', N'Nhân viên 7', '0000000107', 'demo.nv7@gmail.com', 'M', '19950107', 8700000),\n('NV008', N'Nhân viên 8', '0000000108', 'demo.nv8@gmail.com', 'M', '19950108', 8100000),\n('NV009', N'Nhân viên 9', '0000000109', 'demo.nv9@gmail.com', 'F', '19950109', 8800000),\n('NV010', N'Nhân viên 10', '0000000110', 'demo.nv10@gmail.com', 'M', '19950110', 7900000);\nGO\nINSERT INTO dbo.NhaCungCap (maNCC, tenNCC, diaChiNCC, SDT, nhanvienLienHe) VALUES\n('NCC001', N'Nhà cung cấp 1', N'Đà Nẵng', NULL, NULL),\n('NCC002', N'Nhà cung cấp 2', N'Đà Nẵng', NULL, NULL),\n('NCC003', N'Nhà cung cấp 3', N'TP Hồ Chí Minh', NULL, NULL),\n('NCC004', N'Nhà cung cấp 4', N'Quảng Nam', NULL, NULL),\n('NCC005', N'Nhà cung cấp 5', N'Đà Nẵng', NULL, NULL),\n('NCC006', N'Nhà cung cấp 6', N'TP Hồ Chí Minh', NULL, NULL),\n('NCC007', N'Nhà cung cấp 7', N'Quảng Nam', NULL, NULL),\n('NCC008', N'Nhà cung cấp 8', N'Đà Nẵng', NULL, NULL),\n('NCC009', N'Nhà cung cấp 9', N'TP Hồ Chí Minh', NULL, NULL),\n('NCC010', N'Nhà cung cấp 10', N'Quảng Nam', NULL, NULL);\nGO\nINSERT INTO dbo.SanPham (maSP, tenSP, donGiaBan, SoLuongHienCon, soLuongCanDuoi) VALUES\n('SP106001', N'Bàn phím cơ', 120000, 100, 10),\n('SP106002', N'Chuột không dây', 85000, 150, 15),\n('SP106003', N'Tai nghe có dây', 45000, 200, 20),\n('SP106004', N'USB 32GB', 30000, 0, 10),\n('SP106005', N'Webcam Full HD', 260000, 5, 5),\n('SP106006', N'Ổ cứng SSD 1TB', 550000, 25, 5),\n('SP106007', N'Lót chuột', 500000, 10, 20),\n('SP106008', N'Cáp Type-C', 550000, 25, 25),\n('SP106009', N'Màn hình 24 inch', 2350000, 18, 3),\n('SP106010', N'Đế tản nhiệt laptop', 2000000, 40, 5);\nGO\nINSERT INTO dbo.DonDatHang_HoaDon (maDH, maKH, maNV, ngayTaoDH, diaChiGiaoHang, SDTGiaoHang, maHoaDonDienTu, ngayThanhToan, ngayGiaoHang, trangThaiDonHang, trangThaiGiaoHang) VALUES\n('NTB001', 'KH001', 'NV001', '20250601', N'Địa chỉ mẫu', '0000000001', 'HDNTB001', '20250602', '20250605', N'Đã giao', 'BT'),\n('NTB002', 'KH001', 'NV001', '20250608', N'Địa chỉ mẫu', '0000000001', 'HDNTB002', '20250609', '20250612', N'Đã giao', 'BT'),\n('NTB003', 'KH002', 'NV001', '20251229', N'Địa chỉ mẫu', '0000000002', 'HDNTB003', '20260102', '20260104', N'Đã giao', 'BT'),\n('NTB004', 'KH003', 'NV002', '20250620', N'Địa chỉ mẫu', '0000000003', 'HDNTB004', '20250621', '20250624', N'Đã giao', 'BT'),\n('NTB005', 'KH004', 'NV003', '20250702', N'Địa chỉ mẫu', '0000000004', 'HDNTB005', '20250703', '20250706', N'Đã giao', 'BT'),\n('NTB006', 'KH005', 'NV004', '20250710', N'Địa chỉ mẫu', '0000000005', NULL, NULL, NULL, N'Chờ duyệt', 'BT'),\n('NTB007', 'KH006', 'NV005', '20251015', N'Địa chỉ mẫu', '0000000006', NULL, NULL, NULL, N'Chờ duyệt', 'BT'),\n('NTB008', 'KH007', 'NV006', '20250721', N'Địa chỉ mẫu', '0000000007', NULL, NULL, NULL, N'Chờ duyệt', 'BT'),\n('NTB009', 'KH008', 'NV007', '20250728', N'Địa chỉ mẫu', '0000000008', NULL, NULL, NULL, N'Chờ duyệt', 'BT'),\n('NTB010', 'KH009', 'NV008', '20251004', N'Địa chỉ mẫu', '0000000009', NULL, NULL, NULL, N'Chờ duyệt', 'BT');\nGO\nINSERT INTO dbo.ChiTietDonHang (maDH, maSP, soLuongDat, donGia) VALUES\n('NTB001', 'SP106001', 2, 120000),\n('NTB001', 'SP106002', 1, 85000),\n('NTB002', 'SP106001', 1, 120000),\n('NTB003', 'SP106003', 7, 45000),\n('NTB004', 'SP106001', 4, 120000),\n('NTB005', 'SP106004', 2, 30000),\n('NTB006', 'SP106005', 1, 260000),\n('NTB007', 'SP106006', 2, 550000),\n('NTB008', 'SP106007', 1, 500000),\n('NTB009', 'SP106008', 3, 550000);\nGO\nINSERT INTO dbo.PhieuNhap (maPN, maNCC, ngayNhapHang) VALUES\n('PN510001', 'NCC001', '20250105'),\n('PN510002', 'NCC002', '20250112'),\n('PN510003', 'NCC003', '20250120'),\n('PN510004', 'NCC004', '20250202'),\n('PN510005', 'NCC001', '20250210'),\n('PN510006', 'NCC006', '20250218'),\n('PN510007', 'NCC007', '20250225'),\n('PN510008', 'NCC008', '20250303'),\n('PN510009', 'NCC001', '20250311'),\n('PN510010', 'NCC001', '20250319');\nGO\nINSERT INTO dbo.ChiTietPhieuNhap (maPN, maSP, soLuongNhap, giaNhap) VALUES\n('PN510001', 'SP106001', 10, 70000),\n('PN510001', 'SP106002', 12, 45000),\n('PN510002', 'SP106001', 5, 70000),\n('PN510003', 'SP106003', 20, 22000),\n('PN510004', 'SP106002', 8, 45000),\n('PN510005', 'SP106004', 15, 15000),\n('PN510006', 'SP106005', 3, 180000),\n('PN510007', 'SP106006', 4, 400000),\n('PN510008', 'SP106007', 6, 35000),\n('PN510009', 'SP106008', 20, 25000);\nGO\nINSERT INTO dbo.KhuyenMai (tenKM, ngayBatDau, ngayKetThuc, GiamGia) VALUES\n(N'Khuyến mãi đầu năm', '20250101', '20250131', 5),\n(N'Ưu đãi tháng 2', '20250201', '20250228', 8),\n(N'Khuyến mãi tháng 3', '20250301', '20250331', 10),\n(N'Ưu đãi mùa hè', '20250401', '20250430', 7),\n(N'Ngày hội công nghệ', '20250501', '20250531', 12),\n(N'Ưu đãi tháng 6', '20250601', '20250630', 6),\n(N'Khuyến mãi tháng 7', '20250701', '20250731', 9),\n(N'Ưu đãi tựu trường', '20250801', '20250831', 10),\n(N'Khuyến mãi tháng 9', '20250901', '20250930', 5),\n(N'Ưu đãi cuối năm', '20251001', '20251231', 15);\nGO\nINSERT INTO dbo.ChiTietKhuyenMai (maKM, maSP) VALUES\n(1, 'SP106001'),\n(1, 'SP106002'),\n(2, 'SP106003'),\n(3, 'SP106004'),\n(4, 'SP106005'),\n(5, 'SP106006'),\n(6, 'SP106007'),\n(7, 'SP106008'),\n(8, 'SP106009'),\n(9, 'SP106006');\nGO\nINSERT INTO dbo.NhanVien_CV (maNV, maCV, viTriThu) VALUES\n('NV001', 1, 1),\n('NV002', 2, 1),\n('NV003', 3, 1),\n('NV004', 4, 1),\n('NV005', 1, 1),\n('NV006', 2, 1),\n('NV007', 3, 1),\n('NV008', 4, 1),\n('NV009', 1, 1),\n('NV001', 2, 2);\nGO"
}
