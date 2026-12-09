var KHOA_GIO_HANG = 'giohang_Storage';
var KHOA_MA_GIAM = 'choncafe_voucher';

function dinhDangTien(so) {
  return (Number(so) || 0).toLocaleString('vi-VN') + 'đ';
}

function timSanPham(id) {
  if (typeof ds === 'undefined') return null;
  return ds.find(function (sp) { return sp.id === Number(id); }) || null;
}

function tinhDonGia(sp, size) {
  if (!sp) return 0;
  return sp.gia + (sp.coSize ? (GIA_SIZE[size] || 0) : 0);
}

var KHOA_DON_HANG = 'choncafe_donhang';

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

function thongBao(noiDung) {
  var tb = document.getElementById('toast');
  if (!tb) return;
  tb.innerText = noiDung;
  tb.hidden = false;
  clearTimeout(thongBao.hen);
  thongBao.hen = setTimeout(function () { tb.hidden = true; }, 2200);
}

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
    html += '<div class="pcard-sold"><div class="pcard-sold-bar"><span style="width:' + pt + '%"></span></div><em>Đã bán ' + sp.daBan + '</em></div>';
  }
  return html + '</div></article>';
}

function veDanhSach(khung, danhSach, tuyChon) {
  if (!khung) return;
  khung.innerHTML = danhSach.length
    ? danhSach.map(function (sp) { return taoTheSanPham(sp, tuyChon); }).join('')
    : '<p class="pgrid-empty">Không có sản phẩm phù hợp.</p>';
}

document.addEventListener('click', function (e) {
  var nut = e.target.closest('.pcard-add');
  if (!nut) return;
  var sp = timSanPham(nut.dataset.id);
  if (themSanPham(nut.dataset.id)) {
    thongBao('Đã thêm ' + sp.ten + (sp.coSize ? ' (size S)' : '') + ' vào giỏ hàng.');
    if (document.getElementById('addCart')) hienThiGioHang();
  }
});

function timMaGiam(ma) {
  ma = String(ma || '').trim().toUpperCase();
  return maGiamGia.find(function (m) { return m.ma === ma; }) || null;
}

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
  var goiYDN = document.getElementById('login-hint');
  if (goiYDN) goiYDN.hidden = gio.length === 0 || !!sessionStorage.getItem('choncafe_current_user');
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

function veGoiY() {
  var khung = document.getElementById('suggest-grid');
  if (!khung) return;
  var daCo = layGioHang().map(function (d) { return Number(d.id); });
  var goiY = ds.filter(function (sp) { return daCo.indexOf(sp.id) === -1; }).slice(0, 4);
  veDanhSach(khung, goiY.length ? goiY : ds.slice(0, 4));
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
  oMa.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); document.getElementById('voucher-apply').click(); }
  });
  hienThiGioHang();

  var khungDat = document.getElementById('checkout-box');
  var formDat = document.getElementById('checkout-form');
  var msgDat = document.getElementById('checkout-msg');
  var buocQR = document.getElementById('qr-step');
  var oTinh = document.getElementById('co-province');
  var oPhuong = document.getElementById('co-ward');
  var oDuong = document.getElementById('co-street');
  var goiYDiaChi = document.getElementById('address-hint');
  var API_DIA_CHI = 'https://provinces.open-api.vn/api/v2/';
  var MA_TP_HCM = '79';
  var diaChiThuCong = false;
  var donCho = null;

  function baoLoiDat(o, noiDung) {
    var o2 = o.closest('.ct-field') || o.closest('fieldset');
    if (o2) o2.classList.add('ct-error');
    o.focus();
    msgDat.className = 'ct-msg ct-msg-error';
    msgDat.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> ' + noiDung;
  }

  function taiJSON(url, khoa) {
    var daLuu = sessionStorage.getItem(khoa);
    if (daLuu) {
      try { return Promise.resolve(JSON.parse(daLuu)); } catch (e) {}
    }
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (data) {
      try { sessionStorage.setItem(khoa, JSON.stringify(data)); } catch (e) {}
      return data;
    });
  }

  function doDanhSach(select, ds, nhan) {
    select.innerHTML = '<option value="">' + nhan + '</option>' + ds.map(function (x) {
      return '<option value="' + x.code + '">' + x.name + '</option>';
    }).join('');
  }

  function chuyenSangNhapTay() {
    diaChiThuCong = true;
    oTinh.closest('.ct-field').hidden = true;
    oPhuong.closest('.ct-field').hidden = true;
    oDuong.placeholder = 'Địa chỉ đầy đủ (số nhà, đường, phường/xã, tỉnh/thành)*';
    goiYDiaChi.hidden = false;
    goiYDiaChi.innerHTML = '<i class="fa-solid fa-circle-info"></i> Không tải được danh sách địa chỉ, bạn vui lòng nhập địa chỉ đầy đủ.';
  }

  var daTaiTinh = false;
  function taiTinhThanh() {
    if (daTaiTinh) return;
    daTaiTinh = true;
    taiJSON(API_DIA_CHI + 'p/', 'choncafe_dc_tinh').then(function (ds) {
      ds = ds.slice().sort(function (a, b) { return a.name.localeCompare(b.name, 'vi'); });
      doDanhSach(oTinh, ds, 'Chọn tỉnh / thành phố*');
      if (ds.some(function (t) { return String(t.code) === MA_TP_HCM; })) {
        oTinh.value = MA_TP_HCM;
        taiPhuongXa(MA_TP_HCM);
      }
    }).catch(chuyenSangNhapTay);
  }

  function taiPhuongXa(maTinh) {
    oPhuong.disabled = true;
    oPhuong.innerHTML = '<option value="">' + (maTinh ? 'Đang tải phường / xã…' : 'Chọn phường / xã*') + '</option>';
    if (!maTinh) return;
    taiJSON(API_DIA_CHI + 'p/' + maTinh + '?depth=2', 'choncafe_dc_px_' + maTinh).then(function (tinh) {
      if (oTinh.value !== String(maTinh)) return;
      var ds = (tinh.wards || []).slice().sort(function (a, b) { return a.name.localeCompare(b.name, 'vi'); });
      doDanhSach(oPhuong, ds, 'Chọn phường / xã*');
      oPhuong.disabled = false;
    }).catch(chuyenSangNhapTay);
  }

  oTinh.addEventListener('change', function () { taiPhuongXa(oTinh.value); });

  function tenDaChon(select) {
    var o = select.options[select.selectedIndex];
    return o && o.value ? o.textContent : '';
  }

  var tieuDeDat = document.getElementById('checkout-title');
  function hienForm() {
    formDat.hidden = false;
    buocQR.hidden = true;
    tieuDeDat.innerHTML = '<i class="fa-solid fa-truck-fast"></i> THÔNG TIN GIAO HÀNG';
  }

  var choThanhToan = false;
  function daDangNhap() {
    return !!sessionStorage.getItem('choncafe_current_user');
  }
  function yeuCauDangNhap() {
    choThanhToan = true;
    khungDat.hidden = true;
    thongBao('Vui lòng đăng nhập tài khoản để thanh toán.');
    var nut = document.querySelector('#login-hint [data-open-auth]');
    if (nut) nut.click();
  }
  function capNhatDangNhap() {
    var co = daDangNhap();
    document.getElementById('login-hint').hidden = co || layGioHang().length === 0;
    if (!co) khungDat.hidden = true;
  }
  document.addEventListener('choncafe:auth', function () {
    capNhatDangNhap();
    if (daDangNhap() && choThanhToan) {
      choThanhToan = false;
      document.getElementById('checkout-button').click();
    }
  });
  capNhatDangNhap();

  document.getElementById('checkout-button').addEventListener('click', function () {
    if (layGioHang().length === 0) return;
    if (!daDangNhap()) return yeuCauDangNhap();
    khungDat.hidden = false;
    hienForm();
    msgDat.textContent = '';
    taiTinhThanh();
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
  formDat.addEventListener('change', function (e) {
    var o = e.target.closest('.ct-field');
    if (o) o.classList.remove('ct-error');
  });

  function taoDon() {
    var kq = hienThiGioHang();
    if (!kq || kq.gio.length === 0) return null;
    var dc = diaChiThuCong
      ? oDuong.value.trim()
      : [oDuong.value.trim(), tenDaChon(oPhuong), tenDaChon(oTinh)].join(', ');
    return {
      maDon: 'CC' + Date.now().toString().slice(-8),
      luc: new Date().toISOString(),
      taiKhoan: sessionStorage.getItem('choncafe_current_user') || '',
      nguoiNhan: document.getElementById('co-name').value.trim(),
      sdt: document.getElementById('co-phone').value.trim(),
      diaChi: dc,
      ghiChu: document.getElementById('co-note').value.trim(),
      sanPham: kq.gio.map(function (d) {
        var sp = timSanPham(d.id);
        return { id: d.id, ten: sp.ten, size: d.size, sl: d.sl, donGia: tinhDonGia(sp, d.size) };
      }),
      tamTinh: kq.tamTinh,
      maGiam: kq.ma,
      giamGia: kq.giam,
      tongTien: kq.tamTinh - kq.giam
    };
  }

  function luuDon(don, loiNhan) {
    var dsDon = [];
    try { dsDon = JSON.parse(localStorage.getItem(KHOA_DON_HANG) || '[]'); } catch (err) {}
    if (!Array.isArray(dsDon)) dsDon = [];
    dsDon.push(don);
    localStorage.setItem(KHOA_DON_HANG, JSON.stringify(dsDon));

    luuGioHang([]);
    localStorage.removeItem(KHOA_MA_GIAM);
    oMa.value = '';
    formDat.reset();
    hienThiGioHang();
    hienForm();
    khungDat.hidden = true;
    donCho = null;
    var tb = document.getElementById('order-success');
    tb.querySelector('[data-order-text]').textContent = loiNhan;
    tb.hidden = false;
    document.getElementById('empty-cart').hidden = true;
    tb.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function hienBuocQR(don) {
    donCho = don;
    document.getElementById('qr-amount').textContent = dinhDangTien(don.tongTien);
    document.getElementById('qr-amount-raw').value = String(don.tongTien);
    document.getElementById('qr-content').textContent = 'CHONCAFE ' + don.maDon;
    document.getElementById('qr-msg').textContent = '';
    formDat.hidden = true;
    buocQR.hidden = false;
    tieuDeDat.innerHTML = '<i class="fa-solid fa-qrcode"></i> THANH TOÁN CHUYỂN KHOẢN';
    khungDat.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  formDat.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!daDangNhap()) return yeuCauDangNhap();
    var ten = document.getElementById('co-name');
    var sdt = document.getElementById('co-phone');

    if (ten.value.trim().length < 2) return baoLoiDat(ten, 'Vui lòng nhập họ tên người nhận.');
    if (!/^0\d{9}$/.test(sdt.value.replace(/[\s.-]/g, ''))) return baoLoiDat(sdt, 'Số điện thoại gồm 10 số và bắt đầu bằng 0.');
    if (diaChiThuCong) {
      if (oDuong.value.trim().length < 10) return baoLoiDat(oDuong, 'Vui lòng nhập địa chỉ giao hàng đầy đủ.');
    } else {
      if (!oTinh.value) return baoLoiDat(oTinh, 'Vui lòng chọn tỉnh / thành phố.');
      if (!oPhuong.value) return baoLoiDat(oPhuong, 'Vui lòng chọn phường / xã.');
      if (oDuong.value.trim().length < 3) return baoLoiDat(oDuong, 'Vui lòng nhập số nhà, tên đường.');
    }

    var don = taoDon();
    if (!don) return;
    var cachTra = (formDat.querySelector('input[name="co-pay"]:checked') || {}).value;
    if (cachTra === 'qr') {
      don.thanhToan = 'Chuyển khoản QR';
      don.trangThai = 'Chờ xác nhận thanh toán';
      hienBuocQR(don);
      return;
    }
    don.thanhToan = 'Thanh toán khi nhận hàng';
    don.trangThai = 'Chờ xác nhận';
    luuDon(don, 'Cảm ơn ' + don.nguoiNhan + '! Đơn hàng ' + don.maDon + ' (' + dinhDangTien(don.tongTien) +
      ') đã được ghi nhận, bạn thanh toán khi nhận hàng. Chồn Cafe sẽ gọi xác nhận và giao trong giờ mở cửa 7:00 – 22:00.');
  });

  buocQR.addEventListener('click', function (e) {
    var nut = e.target.closest('[data-copy]');
    if (!nut) return;
    var o = document.getElementById(nut.dataset.copy);
    var giaTri = 'value' in o && o.tagName === 'INPUT' ? o.value : o.textContent;
    var xong = function () { thongBao('Đã sao chép: ' + giaTri); };
    if (navigator.clipboard) navigator.clipboard.writeText(giaTri).then(xong, xong); else xong();
  });

  document.getElementById('qr-back').addEventListener('click', function () {
    donCho = null;
    hienForm();
  });

  document.getElementById('qr-done').addEventListener('click', function () {
    if (!daDangNhap()) return yeuCauDangNhap();
    if (!donCho) return hienForm();
    var moi = taoDon();
    if (!moi) return hienForm();
    if (moi.tongTien !== donCho.tongTien) {
      moi.thanhToan = donCho.thanhToan;
      moi.trangThai = donCho.trangThai;
      moi.maDon = donCho.maDon;
      hienBuocQR(moi);
      var m = document.getElementById('qr-msg');
      m.className = 'ct-msg ct-msg-error';
      m.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Giỏ hàng vừa thay đổi, số tiền mới là ' + dinhDangTien(moi.tongTien) + '. Vui lòng kiểm tra lại trước khi chuyển.';
      return;
    }
    luuDon(donCho, 'Cảm ơn ' + donCho.nguoiNhan + '! Đơn hàng ' + donCho.maDon + ' (' + dinhDangTien(donCho.tongTien) +
      ') đã được ghi nhận. Chồn Cafe sẽ kiểm tra khoản chuyển khoản với nội dung "CHONCAFE ' + donCho.maDon +
      '", rồi gọi xác nhận và giao trong giờ mở cửa 7:00 – 22:00.');
  });
}
