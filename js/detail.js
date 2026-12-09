// Trang chi tiết sản phẩm: hiển thị, chọn size, thêm giỏ, sản phẩm tương tự.
(function () {
  var id = Number(new URLSearchParams(window.location.search).get('id'));
  var sp = timSanPham(id);
  var sizeChon = 'S';

  if (!sp) {
    document.getElementById('tensp').innerText = 'Không tìm thấy sản phẩm';
    document.getElementById('hinh').hidden = true;
    document.getElementById('size-row').hidden = true;
    document.querySelector('.purchase-actions').hidden = true;
    return;
  }

  document.title = sp.ten + ' | Chồn Cafe';
  var hinh = document.getElementById('hinh');
  hinh.src = 'images/' + sp.hinh;
  hinh.alt = sp.ten;
  document.getElementById('tensp').innerText = sp.ten;
  document.getElementById('bc-ten').innerText = sp.ten;
  document.getElementById('mota').innerText = sp.mota;

  function capNhatGia() {
    var them = tinhDonGia(sp, sizeChon) - sp.gia;
    document.getElementById('gia').innerHTML = dinhDangTien(sp.gia + them) +
      (sp.giaCu ? ' <del>' + dinhDangTien(sp.giaCu + them) + '</del>' : '');
  }

  // Chọn size (chỉ đồ uống)
  var hangSize = document.getElementById('size-row');
  if (sp.coSize) {
    hangSize.querySelectorAll('.size-option').forEach(function (nut) {
      nut.addEventListener('click', function () {
        sizeChon = nut.dataset.size;
        hangSize.querySelectorAll('.size-option').forEach(function (n) {
          var dangChon = n === nut;
          n.classList.toggle('active', dangChon);
          n.setAttribute('aria-pressed', String(dangChon));
        });
        capNhatGia();
      });
    });
  } else {
    hangSize.hidden = true;
  }
  capNhatGia();

  var thongBaoMua = document.getElementById('purchase-message');
  document.getElementById('add-to-cart').addEventListener('click', function () {
    if (themSanPham(sp.id, sizeChon)) {
      thongBaoMua.innerText = 'Đã thêm ' + sp.ten + (sp.coSize ? ' (size ' + sizeChon + ')' : '') + ' vào giỏ hàng.';
    }
  });
  document.getElementById('buy-now').addEventListener('click', function () {
    if (themSanPham(sp.id, sizeChon)) window.location.href = 'cart.html';
  });

  // Sản phẩm tương tự: cùng loại, khác sản phẩm đang xem. Nút "+" thêm thẳng vào giỏ.
  var tuongTu = ds.filter(function (x) { return x.loai === sp.loai && x.id !== sp.id; });
  veDanhSach(document.getElementById('sptt'), tuongTu);
})();
