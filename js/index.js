// ===== TRANG CHỦ =====
(function () {
  var params = new URLSearchParams(location.search);

  // Mã giảm giá
  var khungMa = document.getElementById('vouchers');
  khungMa.innerHTML = maGiamGia.map(function (m) {
    var dieuKien = m.toiThieu ? 'Giảm ' + m.giam + '% cho đơn từ ' + dinhDangTien(m.toiThieu) : 'Giảm ' + m.giam + '% cho mọi đơn hàng';
    return '<div class="voucher">' +
      '<div class="voucher-left"><i class="fa-solid fa-ticket"></i><span>GIẢM</span><strong>' + m.giam + '%</strong></div>' +
      '<div class="voucher-right">' +
        '<p class="voucher-code">NHẬP MÃ: ' + m.ma + '</p>' +
        '<p class="voucher-desc">' + dieuKien + '</p>' +
        '<div class="voucher-actions">' +
          '<button type="button" class="voucher-copy" data-ma="' + m.ma + '"><i class="fa-regular fa-copy"></i> Sao chép mã</button>' +
          '<button type="button" class="voucher-rule" data-rule="' + dieuKien + '. Nhập mã ở trang Giỏ hàng."><i class="fa-solid fa-circle-info"></i> Điều kiện</button>' +
        '</div>' +
      '</div></div>';
  }).join('');
  khungMa.addEventListener('click', function (e) {
    var nut = e.target.closest('button');
    if (!nut) return;
    if (nut.dataset.rule) { thongBao(nut.dataset.rule); return; }
    var ma = nut.dataset.ma;
    var xong = function () { thongBao('Đã sao chép mã ' + ma); };
    if (navigator.clipboard) navigator.clipboard.writeText(ma).then(xong, xong); else xong();
  });

  // Flash sale
  veDanhSach(document.getElementById('flash-grid'), ds.filter(function (sp) { return sp.giaCu; }), { flash: true });

  // Món mới
  veDanhSach(document.getElementById('new-grid'), ds.filter(function (sp) { return sp.moi; }));

  // Thực đơn theo danh mục (tab)
  var tabs = document.getElementById('menu-tabs');
  tabs.innerHTML = '<button type="button" data-dm="" class="active">Tất cả</button>' +
    danhMuc.map(function (d) { return '<button type="button" data-dm="' + d.ma + '">' + d.ten + '</button>'; }).join('');
  function chonDanhMuc(ma) {
    tabs.querySelectorAll('button').forEach(function (b) { b.classList.toggle('active', b.dataset.dm === ma); });
    veDanhSach(document.getElementById('menu-grid'), ds.filter(function (sp) { return !ma || sp.nhom === ma; }));
  }
  tabs.addEventListener('click', function (e) {
    if (e.target.dataset.dm !== undefined) chonDanhMuc(e.target.dataset.dm);
  });
  var dm = params.get('dm');
  chonDanhMuc(danhMuc.some(function (d) { return d.ma === dm; }) ? dm : '');

  // Hiện danh sách riêng: kết quả tìm kiếm (?q=...) hoặc "Xem tất cả" của một mục (?xem=flash|moi)
  var muc = document.getElementById('ket-qua');
  function hienDanhSachRieng(tieuDe, danhSach, tuyChon) {
    document.getElementById('search-title').innerText = tieuDe + ' (' + danhSach.length + ')';
    veDanhSach(document.getElementById('search-grid'), danhSach, tuyChon);
    muc.hidden = false;
    // Ẩn các mục khác để chỉ thấy sản phẩm của phần đang xem
    ['flash-sale', 'mon-moi', 'thuc-don'].forEach(function (id) { document.getElementById(id).hidden = true; });
    muc.scrollIntoView();
  }

  var tu = (params.get('q') || '').trim();
  var xem = params.get('xem');
  if (tu) {
    var kq = ds.filter(function (sp) { return boDau(sp.ten + ' ' + sp.mota).indexOf(boDau(tu)) !== -1; });
    hienDanhSachRieng('KẾT QUẢ CHO "' + tu.toUpperCase() + '"', kq);
  } else if (xem === 'flash') {
    hienDanhSachRieng('FLASH SALE – TẤT CẢ SẢN PHẨM', ds.filter(function (sp) { return sp.giaCu; }), { flash: true });
  } else if (xem === 'moi') {
    hienDanhSachRieng('MÓN MỚI – TẤT CẢ SẢN PHẨM', ds.filter(function (sp) { return sp.moi; }));
  }
})();
