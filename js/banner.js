// Banner trượt: nút trái/phải, chấm tròn bấm được, tự chuyển sau 5 giây.
// Tạm dừng khi rê chuột / focus vào banner hoặc khi chuyển sang tab khác.
(function () {
  var anh = document.getElementById('banner');
  if (!anh) return;
  var danhSachAnh = [
    { src: 'images/banner-phin-sua-da.webp', alt: 'Phin sữa đá' },
    { src: 'images/banner-san-qua.webp', alt: 'Chương trình săn quà khi mua cà phê phin' },
    { src: 'images/banner3_28_11zon.webp', alt: 'Trà sen – sen bùi, kem mịn' },
    { src: 'images/banner-matcha.webp', alt: 'Matcha latte và matcha dừa mây – phiên bản giới hạn' }
  ];
  var viTri = 0;
  var hen = null;
  var khung = anh.closest('.hero-slider') || anh.parentNode;
  var khungCham = document.querySelector('.hero-dots');
  var cacCham = danhSachAnh.map(function (_, i) {
    var cham = document.createElement('button');
    cham.type = 'button';
    cham.setAttribute('aria-label', 'Xem banner ' + (i + 1));
    cham.addEventListener('click', function () { hienAnh(i); });
    khungCham.appendChild(cham);
    return cham;
  });

  function dung() { clearInterval(hen); hen = null; }
  function chay() {
    dung();
    hen = setInterval(function () { hienAnh(viTri + 1, true); }, 5000);
  }

  function hienAnh(i, tuDong) {
    viTri = (i + danhSachAnh.length) % danhSachAnh.length;
    anh.src = danhSachAnh[viTri].src;
    anh.alt = danhSachAnh[viTri].alt;
    cacCham.forEach(function (c, j) {
      c.classList.toggle('active', j === viTri);
      c.setAttribute('aria-current', j === viTri ? 'true' : 'false');
    });
    if (!tuDong && !dangTamDung()) chay();
  }

  function dangTamDung() { return khung.matches(':hover') || khung.contains(document.activeElement) || document.hidden; }

  khung.addEventListener('mouseenter', dung);
  khung.addEventListener('mouseleave', function () { if (!dangTamDung()) chay(); });
  khung.addEventListener('focusin', dung);
  khung.addEventListener('focusout', function () { setTimeout(function () { if (!dangTamDung()) chay(); }, 0); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) dung(); else if (!dangTamDung()) chay(); });

  document.querySelector('.hero-prev').addEventListener('click', function () { hienAnh(viTri - 1); });
  document.querySelector('.hero-next').addEventListener('click', function () { hienAnh(viTri + 1); });
  hienAnh(0);
})();
