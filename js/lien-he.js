// ===== TRANG LIÊN HỆ: kiểm tra và lưu form (demo, lưu trong trình duyệt) =====
(function () {
  var form = document.getElementById('contact-form');
  var msg = document.getElementById('ct-msg');

  function baoLoi(o, noiDung) {
    o.closest('.ct-field').classList.add('ct-error');
    o.focus();
    msg.className = 'ct-msg ct-msg-error';
    msg.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> ' + noiDung;
    return false;
  }

  form.addEventListener('input', function (e) {
    var o = e.target.closest('.ct-field');
    if (o) o.classList.remove('ct-error');
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ten = document.getElementById('ct-name');
    var email = document.getElementById('ct-email');
    var sdt = document.getElementById('ct-phone');
    var noiDung = document.getElementById('ct-message');

    if (ten.value.trim().length < 2) return baoLoi(ten, 'Vui lòng nhập họ tên.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) return baoLoi(email, 'Email không đúng định dạng.');
    if (!/^0\d{9}$/.test(sdt.value.replace(/[\s.-]/g, ''))) return baoLoi(sdt, 'Số điện thoại gồm 10 số và bắt đầu bằng 0.');
    if (noiDung.value.trim().length < 5) return baoLoi(noiDung, 'Vui lòng nhập nội dung liên hệ.');

    var ds = JSON.parse(localStorage.getItem('choncafe_lienhe') || '[]');
    ds.push({ ten: ten.value.trim(), email: email.value.trim(), sdt: sdt.value.trim(), noiDung: noiDung.value.trim(), luc: new Date().toISOString() });
    localStorage.setItem('choncafe_lienhe', JSON.stringify(ds));

    var tenNguoiGui = ten.value.trim().replace(/</g, '&lt;');
    form.reset();
    msg.className = 'ct-msg ct-msg-ok';
    msg.innerHTML = '<i class="fa-solid fa-circle-check"></i> Cảm ơn ' + tenNguoiGui + '! Chồn Cafe sẽ phản hồi bạn sớm nhất.';
  });
})();
