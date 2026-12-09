// ===== GIỎ HÀNG + THẺ SẢN PHẨM DÙNG CHUNG =====
// Mỗi dòng trong giỏ lưu: { id, size, sl }. Tên, giá, hình lấy từ mảng ds (js/code.js).
var KHOA_GIO_HANG = 'giohang_Storage';
var KHOA_MA_GIAM = 'choncafe_voucher';

function dinhDangTien(so) {
  return (Number(so) || 0).toLocaleString('vi-VN') + 'đ';
}

function timSanPham(id) {
  if (typeof ds === 'undefined') return null;
  return ds.find(function (sp) { return sp.id === Number(id); }) || null;
}

// Đơn giá theo size (bánh không có size).
function tinhDonGia(sp, size) {
  if (!sp) return 0;
  return sp.gia + (sp.coSize ? (GIA_SIZE[size] || 0) : 0);
}

var KHOA_DON_HANG = 'choncafe_donhang';

// Đọc giỏ hàng. Dữ liệu cũ (lưu cả object sản phẩm, chưa có size) được chuyển về dạng { id, size, sl }.
function layGioHang() {
  var data;
  try {
    data = JSON.parse(localStorage.getItem(KHOA_GIO_HANG) || '[]');
  } catch (e) {
    return [];
  }
  if (!Array.isArray(data)) return [];
  var gio = [];
  data.forEach(function (d) {
    var sp = d && timSanPham(d.id);
    if (!sp) return;
    var size = sp.coSize ? (GIA_SIZE.hasOwnProperty(d.size) ? d.size : 'S') : '';
    var sl = Math.max(1, Math.floor(Number(d.sl)) || 1);
    var dong = gio.find(function (x) { return x.id === sp.id && x.size === size; });
    if (dong) dong.sl += sl;
    else gio.push({ id: sp.id, size: size, sl: sl });
  });
  return gio;
}

function luuGioHang(gio) {
  localStorage.setItem(KHOA_GIO_HANG, JSON.stringify(gio));
  capNhatSoLuong();
}

function capNhatSoLuong() {
  var dem = layGioHang().reduce(function (tong, d) { return tong + (Number(d.sl) || 0); }, 0);
  var o = document.getElementById('cart-count');
  if (o) o.innerText = dem;
}

// Thêm sản phẩm. Đồ uống mặc định size S nếu không chọn.
function themSanPham(id, size) {
  var sp = timSanPham(id);
  if (!sp) return false;
  size = sp.coSize ? (size || 'S') : '';
  var gio = layGioHang();
  var dong = gio.find(function (d) { return Number(d.id) === sp.id && (d.size || '') === size; });
  if (dong) dong.sl = (Number(dong.sl) || 0) + 1;
  else gio.push({ id: sp.id, size: size, sl: 1 });
  luuGioHang(gio);
  return true;
}

// Thông báo nổi góc màn hình.
function thongBao(noiDung) {
  var tb = document.getElementById('toast');
  if (!tb) return;
  tb.innerText = noiDung;
  tb.hidden = false;
  clearTimeout(thongBao.hen);
  thongBao.hen = setTimeout(function () { tb.hidden = true; }, 2200);
}

// Thẻ sản phẩm. tuyChon.flash = true để hiện thanh "đã bán".
function taoTheSanPham(sp, tuyChon) {
  tuyChon = tuyChon || {};
  var href = 'detail.html?id=' + sp.id;
  var phanTram = sp.giaCu ? Math.round((1 - sp.gia / sp.giaCu) * 100) : 0;
  var html = '<article class="pcard">' +
    '<a class="pcard-img" href="' + href + '">' +
      '<img src="images/' + sp.hinh + '" alt="' + sp.ten + '" loading="lazy">' +
      (phanTram ? '<span class="pcard-badge">-' + phanTram + '%</span>' : '') +
    '</a>' +
    '<div class="pcard-body">' +
      '<span class="pcard-brand">CHỒN CAFE</span>' +
      '<a class="pcard-name" href="' + href + '">' + sp.ten + '</a>' +
      '<div class="pcard-bottom">' +
        '<div class="pcard-price"><strong>' + dinhDangTien(sp.gia) + '</strong>' +
          (sp.giaCu ? '<del>' + dinhDangTien(sp.giaCu) + '</del>' : '') + '</div>' +
        '<button type="button" class="pcard-add" data-id="' + sp.id + '" aria-label="Thêm ' + sp.ten + ' vào giỏ hàng"><i class="fa-solid fa-plus"></i></button>' +
      '</div>';
  if (tuyChon.flash && sp.daBan) {
    var pt = Math.min(100, Math.round(sp.daBan / sp.tong * 100));
    html += '<div class="pcard-sold"><span style="width:' + pt + '%"></span><em>' + sp.daBan + ' sản phẩm đã bán</em></div>';
  }
  return html + '</div></article>';
}

function veDanhSach(khung, danhSach, tuyChon) {
  if (!khung) return;
  khung.innerHTML = danhSach.length
    ? danhSach.map(function (sp) { return taoTheSanPham(sp, tuyChon); }).join('')
    : '<p class="pgrid-empty">Không có sản phẩm phù hợp.</p>';
}

// Nút "+" trên mọi thẻ sản phẩm (gắn một lần cho cả trang).
document.addEventListener('click', function (e) {
  var nut = e.target.closest('.pcard-add');
  if (!nut) return;
  var sp = timSanPham(nut.dataset.id);
  if (themSanPham(nut.dataset.id)) {
    thongBao('Đã thêm ' + sp.ten + (sp.coSize ? ' (size S)' : '') + ' vào giỏ hàng.');
    if (document.getElementById('addCart')) hienThiGioHang();
  }
});

// ===== MÃ GIẢM GIÁ =====
function timMaGiam(ma) {
  ma = String(ma || '').trim().toUpperCase();
  return maGiamGia.find(function (m) { return m.ma === ma; }) || null;
}

// ===== TRANG GIỎ HÀNG =====
function hienThiGioHang() {
  var bang = document.getElementById('addCart');
  if (!bang) return;
  var gio = layGioHang();
  var tamTinh = 0;
  var html = '';
  gio.forEach(function (dong, i) {
    var sp = timSanPham(dong.id);
    var sl = Number(dong.sl) || 1;
    var donGia = tinhDonGia(sp, dong.size);
    tamTinh += sl * donGia;
    html += '<tr>' +
      '<td data-label="Sản phẩm"><div class="cart-product"><img src="images/' + sp.hinh + '" alt="' + sp.ten + '">' +
        '<span><a href="detail.html?id=' + sp.id + '">' + sp.ten + '</a>' +
        (dong.size ? '<br><small>Size ' + dong.size + '</small>' : '') + '</span></div></td>' +
      '<td data-label="Đơn giá">' + dinhDangTien(donGia) + '</td>' +
      '<td data-label="Số lượng"><div class="qty-control">' +
        '<button type="button" aria-label="Giảm số lượng" onclick="doiSoLuong(' + i + ', -1)"><i class="fa-solid fa-minus"></i></button>' +
        '<span class="cart-quantity">' + sl + '</span>' +
        '<button type="button" aria-label="Tăng số lượng" onclick="doiSoLuong(' + i + ', 1)"><i class="fa-solid fa-plus"></i></button>' +
      '</div></td>' +
      '<td data-label="Thành tiền">' + dinhDangTien(sl * donGia) + '</td>' +
      '<td class="cart-remove-cell"><button type="button" class="remove-product" onclick="xoaSanPham(' + i + ')"><i class="fa-regular fa-trash-can"></i> Xóa</button></td>' +
    '</tr>';
  });
  bang.innerHTML = html;

  // Áp mã giảm giá nếu đủ điều kiện
  var maDung = timMaGiam(localStorage.getItem(KHOA_MA_GIAM));
  var giam = 0;
  var thongBaoMa = '';
  if (maDung && tamTinh > 0) {
    if (tamTinh >= maDung.toiThieu) {
      giam = Math.round(tamTinh * maDung.giam / 100);
      thongBaoMa = 'Đã áp dụng mã ' + maDung.ma + ' (giảm ' + maDung.giam + '%).';
    } else {
      thongBaoMa = 'Mã ' + maDung.ma + ' cần đơn từ ' + dinhDangTien(maDung.toiThieu) + '.';
    }
  }
  document.getElementById('voucher-msg').innerText = thongBaoMa;
  document.getElementById('tamtinh').innerText = dinhDangTien(tamTinh);
  document.getElementById('giamgia').innerText = giam ? '-' + dinhDangTien(giam) : '0đ';
  document.getElementById('tongtien').innerText = dinhDangTien(tamTinh - giam);
  document.getElementById('empty-cart').hidden = gio.length !== 0;
  var daDat = document.getElementById('order-success');
  if (daDat && gio.length) daDat.hidden = true;
  document.getElementById('checkout-button').disabled = gio.length === 0;
  if (gio.length === 0) document.getElementById('checkout-box').hidden = true;
  luuGioHang(gio);
  veGoiY();
  return { gio: gio, tamTinh: tamTinh, giam: giam, ma: giam ? maDung.ma : '' };
}

function doiSoLuong(i, thayDoi) {
  var gio = layGioHang();
  if (!gio[i]) return;
  gio[i].sl = (Number(gio[i].sl) || 1) + thayDoi;
  if (gio[i].sl <= 0) gio.splice(i, 1);
  luuGioHang(gio);
  hienThiGioHang();
}

function xoaSanPham(i) {
  var gio = layGioHang();
  gio.splice(i, 1);
  luuGioHang(gio);
  hienThiGioHang();
}

// Gợi ý: tối đa 5 sản phẩm chưa có trong giỏ.
function veGoiY() {
  var khung = document.getElementById('suggest-grid');
  if (!khung) return;
  var daCo = layGioHang().map(function (d) { return Number(d.id); });
  var goiY = ds.filter(function (sp) { return daCo.indexOf(sp.id) === -1; }).slice(0, 5);
  veDanhSach(khung, goiY.length ? goiY : ds.slice(0, 5));
}

capNhatSoLuong();

if (document.getElementById('addCart')) {
  var oMa = document.getElementById('voucher-input');
  oMa.value = localStorage.getItem(KHOA_MA_GIAM) || '';
  document.getElementById('voucher-apply').addEventListener('click', function () {
    var ma = timMaGiam(oMa.value);
    if (!ma) {
      localStorage.removeItem(KHOA_MA_GIAM);
      hienThiGioHang();
      document.getElementById('voucher-msg').innerText = oMa.value.trim() ? 'Mã giảm giá không hợp lệ.' : '';
      return;
    }
    localStorage.setItem(KHOA_MA_GIAM, ma.ma);
    oMa.value = ma.ma;
    hienThiGioHang();
  });
  // Nhấn Enter trong ô mã cũng áp dụng mã
  oMa.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); document.getElementById('voucher-apply').click(); }
  });
  hienThiGioHang();

  // ===== ĐẶT HÀNG: nhập thông tin giao hàng =====
  var khungDat = document.getElementById('checkout-box');
  var formDat = document.getElementById('checkout-form');
  var msgDat = document.getElementById('checkout-msg');

  function baoLoiDat(o, noiDung) {
    o.closest('.ct-field').classList.add('ct-error');
    o.focus();
    msgDat.className = 'ct-msg ct-msg-error';
    msgDat.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> ' + noiDung;
  }

  document.getElementById('checkout-button').addEventListener('click', function () {
    if (layGioHang().length === 0) return;
    khungDat.hidden = false;
    msgDat.textContent = '';
    var oTen = document.getElementById('co-name');
    var nguoiDung = sessionStorage.getItem('choncafe_current_user');
    if (!oTen.value && nguoiDung) oTen.value = nguoiDung;
    khungDat.scrollIntoView({ behavior: 'smooth', block: 'start' });
    oTen.focus({ preventScroll: true });
  });

  document.getElementById('checkout-cancel').addEventListener('click', function () {
    khungDat.hidden = true;
  });

  formDat.addEventListener('input', function (e) {
    var o = e.target.closest('.ct-field');
    if (o) o.classList.remove('ct-error');
  });

  formDat.addEventListener('submit', function (e) {
    e.preventDefault();
    var ten = document.getElementById('co-name');
    var sdt = document.getElementById('co-phone');
    var diaChi = document.getElementById('co-address');
    var ghiChu = document.getElementById('co-note');

    if (ten.value.trim().length < 2) return baoLoiDat(ten, 'Vui lòng nhập họ tên người nhận.');
    if (!/^0\d{9}$/.test(sdt.value.replace(/[\s.-]/g, ''))) return baoLoiDat(sdt, 'Số điện thoại gồm 10 số và bắt đầu bằng 0.');
    if (diaChi.value.trim().length < 8) return baoLoiDat(diaChi, 'Vui lòng nhập địa chỉ giao hàng đầy đủ.');

    var kq = hienThiGioHang();
    if (!kq || kq.gio.length === 0) return;
    var maDon = 'CC' + Date.now().toString().slice(-8);
    var dsDon = [];
    try { dsDon = JSON.parse(localStorage.getItem(KHOA_DON_HANG) || '[]'); } catch (err) {}
    if (!Array.isArray(dsDon)) dsDon = [];
    dsDon.push({
      maDon: maDon,
      luc: new Date().toISOString(),
      taiKhoan: sessionStorage.getItem('choncafe_current_user') || '',
      nguoiNhan: ten.value.trim(),
      sdt: sdt.value.trim(),
      diaChi: diaChi.value.trim(),
      ghiChu: ghiChu.value.trim(),
      sanPham: kq.gio.map(function (d) {
        var sp = timSanPham(d.id);
        return { id: d.id, ten: sp.ten, size: d.size, sl: d.sl, donGia: tinhDonGia(sp, d.size) };
      }),
      tamTinh: kq.tamTinh,
      maGiam: kq.ma,
      giamGia: kq.giam,
      tongTien: kq.tamTinh - kq.giam
    });
    localStorage.setItem(KHOA_DON_HANG, JSON.stringify(dsDon));

    var tenNguoiNhan = ten.value.trim();
    var tong = kq.tamTinh - kq.giam;
    luuGioHang([]);
    localStorage.removeItem(KHOA_MA_GIAM);
    oMa.value = '';
    formDat.reset();
    hienThiGioHang();
    khungDat.hidden = true;
    var tb = document.getElementById('order-success');
    tb.querySelector('[data-order-text]').textContent = 'Cảm ơn ' + tenNguoiNhan + '! Đơn hàng ' + maDon +
      ' (' + dinhDangTien(tong) + ') đã được ghi nhận. Chồn Cafe sẽ gọi xác nhận và giao trong giờ mở cửa 7:00 – 22:00. (Bản demo, chưa có thanh toán trực tuyến.)';
    tb.hidden = false;
    document.getElementById('empty-cart').hidden = true;
    tb.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}
