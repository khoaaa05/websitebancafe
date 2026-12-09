// ===== HEADER + FOOTER DÙNG CHUNG =====
// Mỗi trang chỉ cần <div id="site-header"></div> và <div id="site-footer"></div>.
// Viết một lần ở đây thay vì chép lại trong từng file HTML.
(function () {
  var dsDanhMuc = typeof danhMuc !== 'undefined' ? danhMuc : [];
  var listDanhMuc = dsDanhMuc.map(function (d) {
    return '<li><a href="index.html?dm=' + d.ma + '#thuc-don"><i class="fa-solid ' + d.icon + '"></i>' + d.ten + '</a></li>';
  }).join('');

  var header =
    '<header class="hd">' +
      '<div class="container hd-top">' +
        '<a class="hd-logo" href="index.html" aria-label="CHONCAFE – về trang chủ">CHONCAFE</a>' +
        '<form class="hd-search" action="index.html" role="search">' +
          '<input type="search" name="q" placeholder="Bạn muốn uống gì hôm nay?" autocomplete="off" aria-label="Tìm sản phẩm">' +
          '<button type="submit" aria-label="Tìm kiếm"><i class="fa-solid fa-magnifying-glass"></i></button>' +
          '<div class="hd-suggest" hidden></div>' +
        '</form>' +
        '<div class="hd-actions">' +
          '<div class="hd-item hd-delivery"><i class="fa-solid fa-truck-fast"></i><span>Giao tận nơi<strong>7:00 – 22:00</strong></span></div>' +
          '<div class="hd-item hd-account" id="auth-buttons"></div>' +
          '<a class="hd-cart" href="cart.html"><i class="fa-solid fa-cart-shopping"></i><span>Giỏ hàng</span><b class="hd-cart-count" id="cart-count">0</b></a>' +
        '</div>' +
      '</div>' +
      '<nav class="hd-nav" aria-label="Điều hướng chính"><div class="container hd-nav-inner">' +
        '<div class="hd-cat">' +
          '<button class="hd-cat-btn" type="button" aria-expanded="false" aria-label="Danh mục sản phẩm"><i class="fa-solid fa-bars"></i><span>Danh mục sản phẩm</span></button>' +
          '<ul class="hd-cat-list">' + listDanhMuc + '</ul>' +
        '</div>' +
        '<a href="index.html"><i class="fa-solid fa-house"></i><span>Trang chủ</span></a>' +
        '<a href="gioi-thieu.html"><i class="fa-solid fa-mug-saucer"></i><span>Giới thiệu</span></a>' +
        '<a href="tin-tuc.html"><i class="fa-regular fa-newspaper"></i><span>Tin tức</span></a>' +
        '<a href="lien-he.html"><i class="fa-solid fa-location-dot"></i><span>Liên hệ</span></a>' +
      '</div></nav>' +
    '</header>';

  var social =
    '<a aria-label="Facebook" href="https://www.facebook.com/" rel="noopener" target="_blank"><i class="fa-brands fa-facebook-f"></i></a>' +
    '<a aria-label="Instagram" href="https://www.instagram.com/" rel="noopener" target="_blank"><i class="fa-brands fa-instagram"></i></a>' +
    '<a aria-label="YouTube" href="https://www.youtube.com/" rel="noopener" target="_blank"><i class="fa-brands fa-youtube"></i></a>' +
    '<a aria-label="TikTok" href="https://www.tiktok.com/" rel="noopener" target="_blank"><i class="fa-brands fa-tiktok"></i></a>';

  var footer =
    '<footer class="ft">' +
      '<div class="container ft-grid">' +
        '<div class="ft-col ft-about">' +
          '<h3><i class="fa-solid fa-mug-hot"></i> CHỒN CAFE</h3>' +
          '<p>Cà phê đậm vị, trọn từng khoảnh khắc. Một chất phin từ 1999.</p>' +
          '<ul class="ft-contact">' +
            '<li><i class="fa-solid fa-location-dot"></i> 215 Nguyễn Văn Luông, Phường Bình Phú, TP. Hồ Chí Minh</li>' +
            '<li><i class="fa-solid fa-store"></i> 6 cửa hàng tại TP. Hồ Chí Minh</li>' +
            '<li><i class="fa-regular fa-clock"></i> 7:00 – 22:00, tất cả các ngày</li>' +
          '</ul>' +
        '</div>' +
        '<div class="ft-col"><h3>VỀ CHỒN CAFE</h3>' +
          '<a href="gioi-thieu.html#nguon-goc">Nguồn gốc</a>' +
          '<a href="gioi-thieu.html#dich-vu">Dịch vụ</a>' +
          '<a href="gioi-thieu.html#dong-hanh">Đồng hành</a>' +
          '<a href="tin-tuc.html">Tin tức</a>' +
        '</div>' +
        '<div class="ft-col"><h3>HỖ TRỢ</h3>' +
          '<a href="index.html#thuc-don">Thực đơn</a>' +
          '<a href="cart.html">Giỏ hàng</a>' +
          '<button type="button" data-open-auth="login">Đăng nhập</button>' +
          '<button type="button" data-open-auth="register">Đăng ký</button>' +
          '<a href="lien-he.html">Liên hệ</a>' +
        '</div>' +
        '<div class="ft-col"><h3>HỆ THỐNG CỬA HÀNG</h3>' +
          '<a href="lien-he.html#cua-hang">Tìm cửa hàng gần nhất</a>' +
        '</div>' +
        '<div class="ft-col ft-follow"><h3>THEO DÕI CHÚNG TÔI</h3>' +
          '<div class="ft-social">' + social + '</div>' +
          '<p>Nhận thông tin món mới và mã giảm giá sớm nhất.</p>' +
          '<form class="ft-news"><input type="email" required placeholder="Nhập địa chỉ email" aria-label="Email nhận tin">' +
            '<button type="submit" aria-label="Đăng ký nhận tin"><i class="fa-solid fa-paper-plane"></i></button></form>' +
          '<p class="ft-news-msg" role="status"></p>' +
        '</div>' +
      '</div>' +
      '<div class="container ft-bottom">© 2026 Chồn Cafe. All rights reserved.</div>' +
    '</footer>' +
    '<a class="to-top" href="#" aria-label="Lên đầu trang"><i class="fa-solid fa-arrow-up"></i></a>' +
    '<div class="toast" id="toast" role="status" hidden></div>';

  document.getElementById('site-header').outerHTML = header;
  document.getElementById('site-footer').outerHTML = footer;

  // Đánh dấu trang đang xem trên thanh menu
  var tenFile = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.hd-nav-inner > a').forEach(function (a) {
    if (a.getAttribute('href') === tenFile) a.classList.add('active');
  });

  // Danh mục: trên điện thoại bấm để mở/đóng
  var nutDM = document.querySelector('.hd-cat-btn');
  nutDM.addEventListener('click', function () {
    var mo = document.querySelector('.hd-cat').classList.toggle('open');
    nutDM.setAttribute('aria-expanded', String(mo));
  });

  // Gợi ý khi gõ vào ô tìm kiếm
  var o = document.querySelector('.hd-search input');
  var hop = document.querySelector('.hd-suggest');
  var params = new URLSearchParams(location.search);
  if (params.get('q')) o.value = params.get('q');
  o.addEventListener('input', function () {
    var tu = boDau(o.value.trim());
    if (!tu || typeof ds === 'undefined') { hop.hidden = true; return; }
    var kq = ds.filter(function (sp) { return boDau(sp.ten).indexOf(tu) !== -1; }).slice(0, 5);
    hop.innerHTML = kq.length ? kq.map(function (sp) {
      return '<a href="detail.html?id=' + sp.id + '"><img src="images/' + sp.hinh + '" alt=""><span>' + sp.ten +
        '<b>' + sp.gia.toLocaleString('vi-VN') + 'đ</b></span></a>';
    }).join('') : '<p><i class="fa-regular fa-face-frown"></i> Không tìm thấy sản phẩm phù hợp.</p>';
    hop.hidden = false;
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.hd-search')) hop.hidden = true;
    if (!e.target.closest('.hd-cat')) document.querySelector('.hd-cat').classList.remove('open');
  });

  // Đăng ký nhận tin (demo: lưu email vào trình duyệt)
  document.querySelector('.ft-news').addEventListener('submit', function (e) {
    e.preventDefault();
    var email = this.querySelector('input').value.trim().toLowerCase();
    var dsEmail = JSON.parse(localStorage.getItem('choncafe_newsletter') || '[]');
    if (dsEmail.indexOf(email) === -1) dsEmail.push(email);
    localStorage.setItem('choncafe_newsletter', JSON.stringify(dsEmail));
    document.querySelector('.ft-news-msg').innerHTML = '<i class="fa-solid fa-circle-check"></i> Cảm ơn bạn đã đăng ký nhận tin!';
    this.reset();
  });

  // Nút lên đầu trang
  var lenDau = document.querySelector('.to-top');
  window.addEventListener('scroll', function () { lenDau.classList.toggle('show', window.scrollY > 400); });
  lenDau.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
})();

// Bỏ dấu tiếng Việt để tìm "tra sen" vẫn ra "Trà sen".
function boDau(s) {
  return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
}
