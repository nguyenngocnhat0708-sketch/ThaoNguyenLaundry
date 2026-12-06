(function () {
  "use strict";
  var core = window.LaundryAppCore;
  var DEMO_USERS = core.DEMO_USERS;
  var SESSION_KEY = core.SESSION_KEY;
  var notify = core.notify;
  var navigate = core.navigate;
  var session = core.session;
  var homeFor = core.homeFor;
  var page = core.page;

  function wireLogin() {
    var form = document.querySelector(".auth-form");
    if (!form) return;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var username = form.elements.username.value.trim();
      var password = form.elements.password.value;
      if (!username || !password) {
        notify("Vui lòng nhập tên đăng nhập và mật khẩu.");
        return;
      }
      var user = DEMO_USERS.find(function (account) {
        return account.username === username && account.password === password;
      });
      if (!user) {
        notify("Tên đăng nhập hoặc mật khẩu không đúng. Vui lòng thử lại.");
        return;
      }
      window.localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({ username: user.username, role: user.role, name: user.name })
      );
      navigate(homeFor(user));
    });
  }

  function wireLogout() {
    document.querySelectorAll(".btn-logout").forEach(function (button) {
      button.addEventListener("click", function () {
        window.localStorage.removeItem(SESSION_KEY);
        navigate("S01_DangNhap.html");
      });
    });
  }

  function wireHome() {
    var user = session();
    document.querySelectorAll(".feature-card").forEach(function (link) {
      var label = link.querySelector(".feature-title");
      var title = label ? label.textContent.trim() : "";
      var target = null;
      if (title === "Quản lý đơn hàng") target = "S07_DanhSachDonHang.html";
      if (title === "Quản lý khách hàng") target = "DanhSachKH.html";
      if (title === "Tra cứu tình trạng ban đầu") target = "TraCuuTinhTrang_1.html";
      if (title === "Quản lý tình trạng ban đầu") target = "S08_ChuaGhiNhan.html";
      if (title === "Quản lý sổ đồ thừa") target = "S04_SoDoThua.html";
      if (title === "Khiếu nại" && user) {
        target = user.role === "owner"
          ? "S13_DanhSachKhieuNai.html"
          : "KhieuNai1(NhanVien).html";
      }
      if (target) {
        link.href = target;
        return;
      }
      link.href = "#";
      link.setAttribute("aria-disabled", "true");
      link.title = "Màn hình này chưa có trong phạm vi hiện tại.";
      link.addEventListener("click", function (event) {
        event.preventDefault();
        notify("Màn hình này chưa có trong phạm vi hiện tại.");
      });
    });
  }

  function wireBackButtons() {
    document.querySelectorAll(
      '.app-bar__back, .app-header__back, .back-btn, [href="#back"]'
    ).forEach(function (button) {
      if (button.tagName === "A" && button.getAttribute("href") !== "#back" && button.getAttribute("href") !== "#") {
        return;
      }
      button.addEventListener("click", function (event) {
        event.preventDefault();
        if (page === "TraCuuTinhTrang_2.html") {
          navigate("TraCuuTinhTrang_1.html");
          return;
        }
        if (page === "TraCuuTinhTrang_1.html") {
          navigate(homeFor(session()));
          return;
        }
        if (window.history.length > 1) window.history.back();
        else navigate(homeFor(session()));
      });
    });
  }

  function wireUnavailableTargets() {
    document.querySelectorAll('a[href="#"]').forEach(function (link) {
      if (
        link.matches(
          ".app-header__back, .back-btn, .feature-card[aria-disabled='true'], .record-card__link"
        )
      ) return;
      link.addEventListener("click", function (event) {
        event.preventDefault();
        notify("Màn hình đích chưa có trong phạm vi hiện tại.");
      });
    });
    document.querySelectorAll(".filter-btn, .icon-btn").forEach(function (button) {
      button.addEventListener("click", function () {
        notify("Bộ lọc nâng cao chưa có trong màn hình hiện tại.");
      });
    });
    document.querySelectorAll(
      ".content-card .btn--outline, .content-card .btn-outline-primary"
    ).forEach(function (button) {
      button.addEventListener("click", function () {
        notify("Màn hình tra cứu tình trạng chi tiết chưa có trong phạm vi hiện tại.");
      });
    });
  }

  window.LaundryAppModules.auth = {
    wireLogin: wireLogin,
    wireLogout: wireLogout,
    wireHome: wireHome,
    wireBackButtons: wireBackButtons,
    wireUnavailableTargets: wireUnavailableTargets
  };
})();
