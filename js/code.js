// ===== DỮ LIỆU DÙNG CHUNG CHO MỌI TRANG =====

// Danh mục sản phẩm (hiện ở thanh "Danh mục sản phẩm").
const danhMuc = [
    {ma:'caphe',     ten:'Cà phê',      icon:'fa-mug-hot'},
    {ma:'tra',       ten:'Trà',         icon:'fa-leaf'},
    {ma:'banhmique', ten:'Bánh mì que', icon:'fa-bread-slice'},
    {ma:'banhngot',  ten:'Bánh ngọt',   icon:'fa-cookie-bite'},
];

// Sản phẩm.
//  loai   : 'nuocuong' | 'banhmi'  (nhóm lớn, dùng cho sản phẩm tương tự)
//  nhom   : mã danh mục ở trên
//  coSize : đồ uống có chọn size S/M/L
//  giaCu  : có giá cũ => đang Flash Sale; daBan/tong dùng cho thanh "đã bán"
//  moi    : hiện ở mục "Món mới - Thử ngay!"
const ds = [
    {id:1, ten:'Cafe dừa',      gia:45000, hinh:'bannercafedua_11_11zon.webp',      loai:'nuocuong', nhom:'caphe', coSize:true, moi:true,
     mota:'Cà phê phin đậm đà hòa cùng cốt dừa xay mịn, béo thơm và mát lạnh.'},
    {id:2, ten:'Americano đào', gia:45000, hinh:'banneramericanodao_16_11zon.webp', loai:'nuocuong', nhom:'caphe', coSize:true, moi:true,
     mota:'Espresso pha loãng kết hợp đào ngâm, vị chua ngọt nhẹ, thanh mát.'},
    {id:3, ten:'Phin sữa đá',   gia:29000, giaCu:35000, daBan:320, tong:400, hinh:'bannerphinsuada_12_11zon.webp', loai:'nuocuong', nhom:'caphe', coSize:true,
     mota:'Cà phê phin truyền thống với sữa đặc, đậm vị và quen thuộc mỗi sáng.'},
    {id:4, ten:'Trà xanh',      gia:35000, giaCu:42000, daBan:208, tong:300, hinh:'bannertraxanh_19_11zon.webp', loai:'nuocuong', nhom:'tra', coSize:true,
     mota:'Trà xanh thơm dịu, hậu vị ngọt nhẹ, giúp tỉnh táo và sảng khoái.'},
    {id:5, ten:'Trà sen',       gia:39000, giaCu:49000, daBan:288, tong:350, hinh:'bannertrasen_22_11zon.webp', loai:'nuocuong', nhom:'tra', coSize:true, moi:true,
     mota:'Trà ướp hương sen thanh tao, thêm hạt sen bùi bùi.'},

    {id:6, ten:'Bánh Mì Que Gà Phô Mai', gia:25000, hinh:'bannerbanhmiquegaphomai_7_11zon.jpeg', loai:'banhmi', nhom:'banhmique', coSize:false, moi:true,
     mota:'Bánh mì que giòn rụm, nhân gà xé và phô mai béo ngậy.'},
    {id:7, ten:'Bánh Mì Que Pate',       gia:19000, giaCu:25000, daBan:348, tong:400, hinh:'bannerbanhmipate_5_11zon.jpeg', loai:'banhmi', nhom:'banhmique', coSize:false,
     mota:'Bánh mì que nóng giòn với pate gan thơm béo, cay nhẹ.'},
    {id:8, ten:'Bánh Croissant',         gia:32000, giaCu:40000, daBan:256, tong:350, hinh:'bannerbanhsungbo_4_11zon.jpeg', loai:'banhmi', nhom:'banhngot', coSize:false,
     mota:'Bánh sừng bò nhiều lớp, vỏ giòn, ruột mềm thơm mùi bơ.'},
];

// Giá cộng thêm theo size (đồ uống).
const GIA_SIZE = { S: 0, M: 6000, L: 10000 };

// Mã giảm giá (nhập ở trang giỏ hàng).
const maGiamGia = [
    {ma:'CHON20', giam:20, toiThieu:300000},
    {ma:'CHON15', giam:15, toiThieu:200000},
    {ma:'CHON10', giam:10, toiThieu:100000},
    {ma:'CHON5',  giam:5,  toiThieu:0},
];
