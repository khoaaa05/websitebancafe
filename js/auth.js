// ===== ĐĂNG NHẬP / ĐĂNG KÝ (jQuery) - dùng chung cho mọi trang =====
// Bản demo cho website tĩnh: tài khoản lưu trong localStorage, mật khẩu băm PBKDF2 có muối.
$(function () {
  const USERS_KEY = "choncafe_users_v1";
  const CURRENT_KEY = "choncafe_current_user";

  $("body").append(`
  <div id="login" role="dialog" aria-modal="true" aria-labelledby="auth-title">
    <div class="auth-card">
      <button id="close-login" type="button" aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button>
      <div class="auth-logo" id="auth-title">XIN CHÀO</div>
      <p class="auth-welcome">Chào mừng bạn đến với Chồn Cafe</p>
      <div aria-label="Tài khoản" class="auth-tabs" role="tablist">
        <button aria-selected="true" class="auth-tab active" id="tab-login" type="button">Đăng nhập</button>
        <button aria-selected="false" class="auth-tab" id="tab-register" type="button">Đăng ký</button>
      </div>
      <p aria-live="polite" class="auth-message" id="auth-message" role="status" style="display:none;"></p>
      <form id="form-login" novalidate>
        <div class="auth-field"><label for="user">Tài khoản</label>
          <input autocomplete="username" id="user" placeholder="Nhập tên tài khoản" required type="text"></div>
        <div class="auth-field"><label for="pass">Mật khẩu</label>
          <input autocomplete="current-password" id="pass" placeholder="Nhập mật khẩu" required type="password"></div>
        <label class="auth-check"><input class="toggle-password" data-target="pass" type="checkbox"> <i class="fa-regular fa-eye"></i> Hiện mật khẩu</label>
        <button class="auth-submit" type="submit"><i class="fa-solid fa-right-to-bracket"></i> Đăng nhập</button>
      </form>
      <form id="form-register" novalidate style="display:none;">
        <div class="auth-field"><label for="reg-user">Tài khoản</label>
          <input autocomplete="username" id="reg-user" maxlength="20" placeholder="3–20 ký tự: chữ, số hoặc _" required type="text"></div>
        <div class="auth-field"><label for="reg-email">Email</label>
          <input autocomplete="email" id="reg-email" placeholder="Nhập email" required type="email"></div>
        <div class="auth-field"><label for="reg-pass">Mật khẩu</label>
          <input autocomplete="new-password" id="reg-pass" placeholder="Tối thiểu 8 ký tự" required type="password"></div>
        <div class="auth-field"><label for="reg-confirm">Xác nhận mật khẩu</label>
          <input autocomplete="new-password" id="reg-confirm" placeholder="Nhập lại mật khẩu" required type="password"></div>
        <label class="auth-check"><input class="toggle-password" data-target="reg-pass,reg-confirm" type="checkbox"> <i class="fa-regular fa-eye"></i> Hiện mật khẩu</label>
        <button class="auth-submit" id="btn-register" type="submit">Tạo tài khoản</button>
      </form>
      <p class="auth-switch" id="switch-to-register">Chưa có tài khoản? <button class="auth-link" data-auth-tab="register" type="button">Đăng ký ngay</button></p>
      <p class="auth-switch" id="switch-to-login" style="display:none;">Đã có tài khoản? <button class="auth-link" data-auth-tab="login" type="button">Đăng nhập</button></p>
      <p class="auth-note">Bản demo đăng nhập dành cho website tĩnh.</p>
    </div>
  </div>`);

  function getUsers() {
    try {
      const data = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
      return Array.isArray(data) ? data : [];
    } catch (error) {
      return [];
    }
  }

  function moForm(tab) {
    $("#login").css("display", "flex");
    switchTab(tab);
  }

  function showMessage(message, success = false) {
    $("#auth-message").text(message)
      .toggleClass("auth-success", success)
      .toggleClass("auth-error", !success)
      .show();
  }

  function switchTab(tab) {
    const registering = tab === "register";
    $("#form-login, #switch-to-register").toggle(!registering);
    $("#form-register, #switch-to-login").toggle(registering);
    $("#tab-login").toggleClass("active", !registering).attr("aria-selected", String(!registering));
    $("#tab-register").toggleClass("active", registering).attr("aria-selected", String(registering));
    $("#auth-message").hide().text("");
    $("#pass, #reg-pass, #reg-confirm").val("").attr("type", "password");
    $(".toggle-password").prop("checked", false);
  }

  // Ô "Tài khoản" trên header
  function updateAuthButtons() {
    const activeUser = sessionStorage.getItem(CURRENT_KEY);
    const loggedIn = !!activeUser && (activeUser === "admin" || getUsers().some(u => u.username === activeUser));
    const $box = $("#auth-buttons").empty();
    if (loggedIn) {
      $box.append('<i class="fa-regular fa-user"></i>', $("<span>").append("Xin chào, ", $("<strong>").text(activeUser),
        '<button type="button" id="btn-logout"><i class="fa-solid fa-right-from-bracket"></i> Đăng xuất</button>'));
    } else {
      sessionStorage.removeItem(CURRENT_KEY);
      // Cả ô (icon + chữ + khoảng đệm xung quanh) là một nút, bấm chỗ nào cũng mở form
      $box.append('<button type="button" class="hd-account-btn" data-open-auth="login" aria-label="Đăng nhập hoặc đăng ký">' +
        '<i class="fa-regular fa-user"></i><span>Tài khoản<small>Đăng nhập / Đăng ký</small></span></button>');
    }
    $("#login").hide();
  }
  updateAuthButtons();

  $(document).on("click", "[data-open-auth]", function () { moForm($(this).data("open-auth")); });
  $("#close-login").on("click", function () { $("#login").hide(); });
  $("#login").on("click", function (e) { if (e.target === this) $(this).hide(); });
  $(document).on("keydown", function (e) { if (e.key === "Escape") $("#login").hide(); });
  $("#tab-login, [data-auth-tab='login']").on("click", function () { switchTab("login"); });
  $("#tab-register, [data-auth-tab='register']").on("click", function () { switchTab("register"); });

  $(".toggle-password").on("change", function () {
    const type = $(this).is(":checked") ? "text" : "password";
    $(this).data("target").split(",").forEach(id => $("#" + id).attr("type", type));
  });

  async function hashPassword(password, salt) {
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const saltBytes = Uint8Array.from(salt.match(/.{2}/g), v => parseInt(v, 16));
    const result = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: saltBytes, iterations: 100000, hash: "SHA-256" }, key, 256);
    return Array.from(new Uint8Array(result), byte => byte.toString(16).padStart(2, "0")).join("");
  }

  $("#form-register").on("submit", async function (event) {
    event.preventDefault();
    const username = $("#reg-user").val().trim();
    const email = $("#reg-email").val().trim().toLowerCase();
    const password = $("#reg-pass").val();
    const confirm = $("#reg-confirm").val();

    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) { showMessage("Tài khoản phải có 3–20 ký tự, chỉ gồm chữ không dấu, số hoặc dấu _."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showMessage("Email không đúng định dạng."); return; }
    if (password.length < 8) { showMessage("Mật khẩu cần có ít nhất 8 ký tự."); return; }
    if (password !== confirm) { showMessage("Mật khẩu xác nhận không khớp."); return; }
    const users = getUsers();
    if (username.toLowerCase() === "admin" || users.some(u => u.username.toLowerCase() === username.toLowerCase())) { showMessage("Tên tài khoản đã tồn tại."); return; }
    if (users.some(u => u.email === email)) { showMessage("Email này đã được sử dụng."); return; }

    $("#btn-register").prop("disabled", true).text("Đang đăng ký...");
    try {
      const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)), v => v.toString(16).padStart(2, "0")).join("");
      const passwordHash = await hashPassword(password, salt);
      users.push({ username, email, salt, passwordHash });
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      this.reset();
      switchTab("login");
      $("#user").val(username);
      showMessage("Đăng ký thành công! Hãy đăng nhập bằng tài khoản mới.", true);
    } catch (error) {
      showMessage("Không lưu được tài khoản. Hãy mở website bằng Live Server trên localhost.");
    } finally {
      $("#btn-register").prop("disabled", false).text("Tạo tài khoản");
    }
  });

  $("#form-login").on("submit", async function (event) {
    event.preventDefault();
    const username = $("#user").val().trim();
    const password = $("#pass").val();
    if (!username || !password) { showMessage("Vui lòng nhập đầy đủ tài khoản và mật khẩu."); return; }

    // Tài khoản demo admin / 1234 (chỉ dùng để chấm bài)
    let correct = username === "admin" && password === "1234";
    let displayName = username;
    if (!correct) {
      const user = getUsers().find(u => u.username.toLowerCase() === username.toLowerCase());
      if (user) {
        try {
          correct = (await hashPassword(password, user.salt)) === user.passwordHash;
          displayName = user.username;
        } catch (error) {
          showMessage("Trình duyệt không hỗ trợ xác thực demo. Hãy sử dụng localhost.");
          return;
        }
      }
    }
    if (correct) {
      sessionStorage.setItem(CURRENT_KEY, displayName);
      updateAuthButtons();
      thongBao("Đăng nhập thành công. Xin chào " + displayName + "!");
    } else {
      showMessage("Sai tài khoản hoặc mật khẩu.");
    }
  });

  $("#auth-buttons").on("click", "#btn-logout", function () {
    sessionStorage.removeItem(CURRENT_KEY);
    updateAuthButtons();
  });
});
