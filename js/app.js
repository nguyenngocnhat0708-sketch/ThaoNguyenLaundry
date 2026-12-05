(function () {
  "use strict";

  var DATA_KEY = "thao-nguyen-laundry-data-v1";
  var SESSION_KEY = "thao-nguyen-laundry-session-v1";
  var DEMO_USERS = [
    {
      username: "staff.demo",
      password: "Demo1234",
      role: "staff",
      name: "Lê Hoàng Minh",
    },
    {
      username: "owner.demo",
      password: "Demo1234",
      role: "owner",
      name: "Phạm Gia Huy",
    },
  ];

  function seedData() {
    return {
      version: 1,
      customers: [
        {
          id: "KH0025",
          name: "Lê Thu Hà",
          phone: "0912 345 678",
        },
        {
          id: "KH0026",
          name: "Hoàng Gia Bảo",
          phone: "0938 215 604",
        },
        {
          id: "KH0027",
          name: "Nguyễn Thị Lan",
          phone: "0903 421 876",
        },
        {
          id: "KH0028",
          name: "Đỗ Minh Châu",
          phone: "0908 246 135",
        },
        {
          id: "KH0029",
          name: "Phạm Minh Khôi",
          phone: "0917 253 468",
        },
      ],
      orders: [
        {
          id: "DH-2611-0051",
          customerId: "KH0025",
          date: "2026-11-06",
          dueDate: "2026-11-10",
          status: "Đang ghi nhận",
          total: 185000,
          items: [
            {
              id: "QA-0210",
              type: "Áo khoác",
              color: "Xanh navy",
              service: "Giặt hấp",
              price: 185000,
              condition: null,
            },
          ],
        },
        {
          id: "DH-2611-0054",
          customerId: "KH0026",
          date: "2026-11-08",
          dueDate: "2026-11-12",
          status: "Đang ghi nhận",
          total: 96000,
          items: [],
        },
        {
          id: "DH-2611-0053",
          customerId: "KH0028",
          date: "2026-11-07",
          dueDate: "2026-11-11",
          status: "Chờ khách xác nhận",
          total: 250000,
          items: [],
        },
        {
          id: "DH-2611-0049",
          customerId: "KH0029",
          date: "2026-11-04",
          dueDate: "2026-11-08",
          status: "Hoàn tất",
          total: 142000,
          items: [],
        },
        {
          id: "DH-2610-0127",
          customerId: "KH0025",
          date: "2026-10-28",
          dueDate: "2026-11-01",
          status: "Đã giao",
          total: 320000,
          items: [],
        },
        {
          id: "DH-2610-0111",
          customerId: "KH0026",
          date: "2026-10-26",
          dueDate: "2026-10-30",
          status: "Đã hủy",
          total: 78000,
          items: [],
        },
        {
          id: "DH-2611-0042",
          customerId: "KH0027",
          date: "2026-11-05",
          dueDate: "2026-11-09",
          status: "Đang ghi nhận",
          total: 185000,
          items: [
            {
              id: "SP-0101",
              type: "Áo sơ mi",
              color: "Trắng",
              service: "Giặt thường",
              price: 45000,
              condition: null,
            },
            {
              id: "SP-0102",
              type: "Áo khoác",
              color: "Đen",
              service: "Giặt hấp",
              price: 60000,
              condition: null,
            },
            {
              id: "SP-0103",
              type: "Quần tây",
              color: "Xám",
              service: "Giặt thường",
              price: 55000,
              condition: null,
            },
            {
              id: "SP-0104",
              type: "Khăn",
              color: "Kem",
              service: "Giặt thường",
              price: 25000,
              condition: null,
            },
          ],
        },
        {
          id: "DH-2611-0057",
          customerId: "KH0026",
          date: "2026-11-06",
          dueDate: "2026-11-10",
          status: "Chờ khách xác nhận",
          total: 200000,
          items: [
            {
              id: "QA-0101",
              type: "Áo sơ mi",
              color: "Trắng",
              service: "Giặt thường",
              price: 40000,
              condition: { status: "Bình thường", photos: [] },
            },
            {
              id: "QA-0102",
              type: "Áo khoác",
              color: "Đen",
              service: "Giặt hấp",
              price: 70000,
              condition: { status: "Bất thường", photos: [] },
            },
            {
              id: "QA-0103",
              type: "Quần tây",
              color: "Xám",
              service: "Giặt thường",
              price: 55000,
              condition: { status: "Bình thường", photos: [] },
            },
            {
              id: "QA-0104",
              type: "Khăn",
              color: "Kem",
              service: "Giặt thường",
              price: 35000,
              condition: { status: "Bình thường", photos: [] },
            },
          ],
        },
      ],
      leftovers: [
        {
          id: "DT-0024",
          description: "Áo polo xanh navy, size L, cổ bẻ, trơn không họa tiết.",
          date: "2026-11-12T09:20:00",
          status: "Lưu kho",
          location: "A-03",
        },
        {
          id: "DT-0023",
          description: "Khăn len xám nhạt, gấp gọn, không nhãn mác",
          date: "2026-11-10T16:45:00",
          status: "Đã trả khách",
          location: "A-02",
        },
        {
          id: "DT-0022",
          description: "Áo thun trắng, size M, không nhãn",
          date: "2026-11-09T14:10:00",
          status: "Thất lạc",
          location: "B-01",
        },
        {
          id: "DT-0021",
          description: "Khăn choàng kem, viền chỉ may mảnh",
          date: "2026-11-07T15:30:00",
          status: "Xử lý khác",
          location: "A-01",
        },
      ],
      complaints: [
        {
          id: "KN-2611-0012",
          orderId: "DH-2611-0031",
          customer: "Phạm Minh Khôi",
          type: "Hư hỏng",
          date: "2026-11-09T09:45:00",
          status: "Chờ xác minh",
          description: "Khách phản ánh quần áo bị hư hỏng sau khi giặt.",
          preliminary: "Không khớp",
          note: "Cần đối chiếu tình trạng ban đầu.",
        },
        {
          id: "KN-2611-0013",
          orderId: "DH-2611-0046",
          customer: "Vũ Thanh Hà",
          type: "Thất lạc/Nhầm đồ",
          date: "2026-11-09T08:20:00",
          status: "Chờ xác minh",
          description: "Khách báo thiếu một món trong đơn.",
          preliminary: "Chưa đối chiếu",
          note: "",
        },
        {
          id: "KN-2611-0009",
          orderId: "DH-2611-0027",
          customer: "Phạm Minh Khôi",
          type: "Hư hỏng",
          date: "2026-11-07T14:25:00",
          status: "Chờ xử lý",
          description: "Khách phản ánh quần jean xanh bị phai màu sau khi giặt.",
          preliminary: "Không khớp",
          note: "Màu quần khi tiếp nhận đồng đều, chưa có dấu hiệu phai.",
        },
        {
          id: "KN-2611-0018",
          orderId: "DH-2611-0064",
          customer: "Nguyễn Quang Khải",
          type: "Hư hỏng",
          date: "2026-11-14T10:25:00",
          status: "Chờ xử lý",
          description: "Khách phản ánh áo khoác kaki bị sờn vải nhẹ ở cổ tay sau khi giặt.",
          preliminary: "Không khớp",
          note: "Bề mặt vải khi nhận đồng đều, chưa ghi nhận vết sờn trước giặt.",
        },
      ],
    };
  }

  function notify(message) {
    var status = document.getElementById("app-status");
    if (!status) {
      status = document.createElement("p");
      status.id = "app-status";
      status.setAttribute("role", "status");
      status.style.cssText =
        "position:fixed;z-index:10000;left:16px;right:16px;bottom:16px;padding:12px 16px;background:#172b4d;color:#fff;border-radius:8px;box-shadow:0 4px 16px #0003";
      document.body.appendChild(status);
    }
    status.textContent = message;
    status.hidden = false;
    window.clearTimeout(status.timer);
    status.timer = window.setTimeout(function () {
      status.hidden = true;
    }, 4000);
  }

  function loadData() {
    var raw;
    try {
      raw = window.localStorage.getItem(DATA_KEY);
    } catch (error) {
      notify("Trình duyệt không cho phép lưu dữ liệu cục bộ.");
      return null;
    }
    if (raw === null) {
      var initial = seedData();
      try {
        window.localStorage.setItem(DATA_KEY, JSON.stringify(initial));
      } catch (error) {
        notify("Không thể khởi tạo dữ liệu demo trong bộ nhớ trình duyệt.");
        return null;
      }
      return initial;
    }
    try {
      var parsed = JSON.parse(raw);
      if (
        !parsed ||
        parsed.version !== 1 ||
        !Array.isArray(parsed.customers) ||
        !Array.isArray(parsed.orders) ||
        !Array.isArray(parsed.leftovers) ||
        !Array.isArray(parsed.complaints)
      ) {
        notify("Phiên bản hoặc cấu trúc dữ liệu demo không được hỗ trợ.");
        return null;
      }
      return parsed;
    } catch (error) {
      notify("Dữ liệu demo bị lỗi định dạng. Không thể tải dữ liệu đã lưu.");
      return null;
    }
  }

  function saveData(next) {
    try {
      window.localStorage.setItem(DATA_KEY, JSON.stringify(next));
      state = next;
      return true;
    } catch (error) {
      notify("Không thể lưu cục bộ. Dung lượng trình duyệt có thể đã đầy.");
      return false;
    }
  }

  var state = loadData();
  var page = window.location.pathname.split("/").pop();
  var params = new URLSearchParams(window.location.search);

  function customerById(id) {
    return state && state.customers.find(function (customer) {
      return customer.id === id;
    });
  }

  function findOrder(id) {
    return state && state.orders.find(function (order) {
      return order.id === id;
    });
  }

  function nextId(prefix, ids) {
    var index = 1;
    var id;
    do {
      id = prefix + "-" + String(index).padStart(5, "0");
      index += 1;
    } while (ids.indexOf(id) !== -1);
    return id;
  }

  function allGarmentIds() {
    var ids = [];
    if (!state) return ids;
    state.orders.forEach(function (order) {
      order.items.forEach(function (item) { ids.push(item.id); });
    });
    return ids;
  }

  function session() {
    var raw;
    try {
      raw = window.localStorage.getItem(SESSION_KEY);
    } catch (error) {
      notify("Không thể đọc phiên đăng nhập cục bộ.");
      return null;
    }
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch (error) {
      window.localStorage.removeItem(SESSION_KEY);
      return null;
    }
  }

  function homeFor(user) {
    return user && user.role === "owner"
      ? "S03_TrangChu.html"
      : "S02_TrangChu.html";
  }

  function navigate(file, query) {
    window.location.href = file + (query || "");
  }

  function requireSession() {
    if (page === "S01_DangNhap.html") return;
    var user = session();
    if (!user) {
      navigate("S01_DangNhap.html");
      return;
    }
    if (page === "S03_TrangChu.html" && user.role !== "owner") {
      navigate(homeFor(user));
      return;
    }
    if (
      ["S13_DanhSachKhieuNai.html", "S14_XacMinhKhieuNai.html", "S15_PAXuLyKhieuNai.html"].indexOf(page) !== -1 &&
      user.role !== "owner"
    ) {
      notify("Chức năng này chỉ dành cho Chủ cửa hàng.");
      navigate(homeFor(user));
      return;
    }
    if (page === "S02_TrangChu.html" && user.role === "owner") {
      navigate(homeFor(user));
      return;
    }
    document.querySelectorAll(".user-name").forEach(function (element) {
      element.textContent = user.name;
    });
    document.querySelectorAll(".user-avatar").forEach(function (element) {
      element.textContent = user.name.charAt(0);
    });
  }

  function setText(selector, value) {
    var element = document.querySelector(selector);
    if (element) element.textContent = value == null ? "" : value;
  }

  function money(value) {
    return new Intl.NumberFormat("vi-VN").format(Number(value) || 0) + " ₫";
  }

  function escapeText(value) {
    return String(value == null ? "" : value);
  }

  function formatDate(value) {
    if (!value) return "";
    var date = new Date(value);
    if (isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat("vi-VN").format(date);
  }

  function parseVietnamDate(value) {
    var match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
    if (!match) return null;
    var day = Number(match[1]);
    var month = Number(match[2]);
    var year = Number(match[3]);
    var date = new Date(year, month - 1, day);
    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) return null;
    return year + "-" + String(month).padStart(2, "0") + "-" + String(day).padStart(2, "0");
  }

  function createPhotoPicker(input, preview, counter, cameraButton, galleryButton) {
    var photos = [];
    var pending = 0;
    if (!input) return { getData: function () { return []; } };

    function render() {
      if (counter) counter.textContent = photos.length + "/3 ảnh";
      if (!preview) return;
      preview.replaceChildren();
      photos.forEach(function (photo, index) {
        var image = document.createElement("img");
        image.className = "preview-img";
        image.src = photo.dataUrl;
        image.alt = "Ảnh đồ thừa " + (index + 1);
        preview.appendChild(image);
      });
    }

    function choose(capture) {
      if (capture) input.setAttribute("capture", "environment");
      else input.removeAttribute("capture");
      input.click();
    }

    if (cameraButton) cameraButton.addEventListener("click", function () { choose(true); });
    if (galleryButton) galleryButton.addEventListener("click", function () { choose(false); });
    input.addEventListener("change", function () {
      var files = Array.prototype.slice.call(input.files || []);
      files.forEach(function (file) {
        if (photos.length + pending >= 3) {
          notify("Chỉ được lưu tối đa 3 ảnh cho mỗi món.");
          return;
        }
        if (["image/jpeg", "image/png"].indexOf(file.type) === -1) {
          notify("Chỉ chấp nhận ảnh JPG hoặc PNG.");
          return;
        }
        if (file.size > 300 * 1024) {
          notify("Mỗi ảnh tối đa 300 KB để lưu cục bộ.");
          return;
        }
        pending += 1;
        var reader = new FileReader();
        reader.addEventListener("load", function () {
          photos.push({ dataUrl: reader.result, size: file.size });
          pending -= 1;
          render();
        });
        reader.addEventListener("error", function () {
          pending -= 1;
          notify("Không thể đọc ảnh đã chọn. Vui lòng chọn lại.");
        });
        reader.readAsDataURL(file);
      });
      input.value = "";
    });
    render();
    return {
      getData: function () {
        return pending ? null : photos.slice();
      },
      clear: function () {
        photos = [];
        render();
      },
    };
  }

  function storedPhotoBytes() {
    var total = 0;
    if (!state) return total;
    state.orders.forEach(function (order) {
      order.items.forEach(function (item) {
        if (item.condition && item.condition.photos) {
          item.condition.photos.forEach(function (photo) {
            total += Number(photo.size) || 0;
          });
        }
      });
    });
    state.leftovers.forEach(function (leftover) {
      (leftover.photos || []).forEach(function (photo) {
        total += Number(photo.size) || 0;
      });
    });
    return total;
  }

  function withinPhotoLimit(photos, replacedBytes) {
    var incoming = photos.reduce(function (sum, photo) {
      return sum + (Number(photo.size) || 0);
    }, 0);
    if (storedPhotoBytes() - (replacedBytes || 0) + incoming > 2 * 1024 * 1024) {
      notify("Tổng dung lượng ảnh lưu cục bộ không được vượt quá 2 MB.");
      return false;
    }
    return true;
  }

  function wireLogin() {
    var form = document.querySelector(".auth-form");
    if (!form) return;
    var hint = document.createElement("p");
    hint.className = "demo-login-hint";
    hint.textContent =
      "Tài khoản demo — Nhân viên: staff.demo / Demo1234 · Chủ cửa hàng: owner.demo / Demo1234";
    form.insertBefore(hint, form.firstChild);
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
      if (title === "Quản lý tình trạng ban đầu") target = "S08_ChuaGhiNhan.html";
      if (title === "Quản lý sổ đồ thừa") target = "S04_SoDoThua.html";
      if (title === "Khiếu nại" && user && user.role === "owner") {
        target = "S13_DanhSachKhieuNai.html";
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

  function statusClass(status) {
    if (status === "Chờ khách xác nhận" || status === "Không xác nhận") return "badge--warning";
    if (status === "Hoàn tất" || status === "Đã giao") return "badge--success";
    if (status === "Đã hủy") return "badge--abnormal";
    return "";
  }

  function makeOrderCard(order, actionable) {
    var customer = customerById(order.customerId);
    var element = document.createElement(actionable ? "button" : "div");
    element.className = "order-card";
    if (actionable) element.type = "button";
    var main = document.createElement("span");
    main.className = "order-card__main";
    var code = document.createElement("span");
    code.className = "order-card__code";
    code.textContent = order.id;
    var customerLine = document.createElement("span");
    customerLine.className = "order-card__customer";
    customerLine.textContent =
      (customer ? customer.name : "Khách hàng") + " · " + formatDate(order.date);
    main.appendChild(code);
    main.appendChild(document.createElement("br"));
    main.appendChild(customerLine);
    var side = document.createElement("span");
    side.className = "order-card__side";
    var total = document.createElement("span");
    total.className = "order-card__amount";
    total.textContent = money(order.total);
    var badge = document.createElement("span");
    badge.className = "badge " + statusClass(order.status);
    badge.textContent = order.status;
    side.appendChild(total);
    side.appendChild(badge);
    element.appendChild(main);
    element.appendChild(side);
    if (actionable) {
      var chevron = document.createElement("span");
      chevron.className = "order-card__chevron";
      chevron.setAttribute("aria-hidden", "true");
      chevron.textContent = "›";
      element.appendChild(chevron);
      element.addEventListener("click", function () {
        var target = order.status === "Chờ khách xác nhận"
          ? "S11_ChoKhachXacNhan.html"
          : "S10_DangGhiNhan.html";
        navigate(target, "?order=" + encodeURIComponent(order.id));
      });
    }
    return element;
  }

  function wireOrdersList() {
    var list = document.querySelector(".order-list");
    if (!list || !state) return;
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".tabs__tab"));
    var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
    var search = document.querySelector('input[type="search"]');
    var meta = document.querySelector(".list-meta");
    var needsAction = false;
    var activeStatus = "Tất cả";

    function render() {
      var query = search ? search.value.trim().toLocaleLowerCase("vi") : "";
      var orders = state.orders.slice().sort(function (left, right) {
        return new Date(right.date) - new Date(left.date);
      }).filter(function (order) {
        if (needsAction && order.status !== "Không xác nhận") return false;
        var matchesStatus = activeStatus === "Chờ xác nhận"
          ? order.status === "Chờ khách xác nhận"
          : order.status === activeStatus;
        if (!needsAction && activeStatus !== "Tất cả" && !matchesStatus) return false;
        var customer = customerById(order.customerId);
        var text = [order.id, customer && customer.name, customer && customer.phone]
          .join(" ")
          .toLocaleLowerCase("vi");
        return !query || text.indexOf(query) !== -1;
      });
      list.replaceChildren();
      orders.forEach(function (order) {
        var row = document.createElement("li");
        row.appendChild(makeOrderCard(order, !needsAction));
        list.appendChild(row);
      });
      if (!orders.length) {
        var empty = document.createElement("li");
        empty.className = "list-empty";
        empty.textContent = needsAction
          ? "Không có đơn hàng ở trạng thái “Không xác nhận”."
          : "Không tìm thấy đơn hàng phù hợp.";
        list.appendChild(empty);
      }
      if (meta) meta.textContent = "Mới nhất trước · " + orders.length + " đơn hàng";
      if (tabs[1]) {
        var count = state.orders.filter(function (order) {
          return order.status === "Không xác nhận";
        }).length;
        tabs[1].textContent = "Cần xử lý · " + count;
      }
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        needsAction = index === 1;
        tabs.forEach(function (item, itemIndex) {
          item.setAttribute("aria-selected", itemIndex === index ? "true" : "false");
        });
        render();
      });
    });
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        needsAction = false;
        activeStatus = chip.textContent.trim();
        chips.forEach(function (item) {
          item.setAttribute("aria-pressed", item === chip ? "true" : "false");
        });
        render();
      });
    });
    if (search) search.addEventListener("input", render);
    var createButton = document.querySelector(".app-bar__action");
    if (createButton) createButton.addEventListener("click", function () {
      navigate("S12_TaoDonHang.html");
    });
    render();
  }

  function wireCreateOrder() {
    var form = document.getElementById("order-form");
    if (!form || !state) return;
    var customerSearch = document.getElementById("customer-search");
    var selectedCustomer = null;
    var selectedName = document.querySelector(".customer-selected .customer__name");
    var selectedPhone = document.querySelector(".customer-selected .customer__phone");
    var selectedAvatar = document.querySelector(".customer-selected .avatar");
    var swapButton = document.querySelector(".customer-selected .text-button");
    var initialCustomer = state.customers.find(function (customer) {
      return customer.phone === "0938 215 604";
    });
    selectedCustomer = initialCustomer || null;

    function showCustomer(customer) {
      selectedCustomer = customer;
      if (selectedName) selectedName.textContent = customer ? customer.name : "Chưa chọn khách hàng";
      if (selectedPhone) selectedPhone.textContent = customer ? customer.phone : "";
      if (selectedAvatar) selectedAvatar.textContent = customer ? customer.name.slice(0, 2) : "?";
      if (customerSearch) customerSearch.value = customer ? customer.phone : "";
    }
    showCustomer(selectedCustomer);

    if (customerSearch) {
      customerSearch.addEventListener("change", function () {
        var query = customerSearch.value.replace(/\s/g, "");
        var matches = state.customers.filter(function (customer) {
          return customer.phone.replace(/\s/g, "").indexOf(query) !== -1 && query.length > 0;
        });
        if (matches.length === 1) showCustomer(matches[0]);
        else {
          selectedCustomer = null;
          notify("Không tìm thấy khách hàng phù hợp trong dữ liệu demo.");
        }
      });
    }
    if (swapButton) swapButton.addEventListener("click", function () {
      if (customerSearch) {
        customerSearch.value = "";
        customerSearch.focus();
      }
      selectedCustomer = null;
    });
    var addItem = document.querySelector(".garments__head .link-button");
    if (addItem) addItem.addEventListener("click", function (event) {
      event.preventDefault();
      notify("Hãy lưu đơn trước; thêm quần áo được hỗ trợ ở màn chi tiết đơn.");
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!selectedCustomer) {
        notify("Vui lòng chọn khách hàng đã có trong dữ liệu demo.");
        return;
      }
      var garmentRows = Array.prototype.slice.call(form.querySelectorAll(".garment"));
      if (!garmentRows.length) {
        notify("Đơn hàng cần có ít nhất một món quần áo.");
        return;
      }
      var dateInput = document.getElementById("due-date");
      var dueDate = dateInput ? dateInput.value.trim() : "";
      var dueDateISO = parseVietnamDate(dueDate);
      if (!dueDateISO) {
        notify("Vui lòng nhập ngày hẹn trả theo định dạng dd/mm/yyyy.");
        if (dateInput) dateInput.focus();
        return;
      }
      var usedItemIds = allGarmentIds();
      var items = garmentRows.map(function (row) {
        var name = row.querySelector(".garment__name");
        var service = row.querySelector(".garment__service");
        var price = row.querySelector(".garment__price");
        var pieces = name ? name.textContent.split("·") : [];
        var itemId = nextId("QA", usedItemIds);
        usedItemIds.push(itemId);
        return {
          id: itemId,
          type: pieces[0] ? pieces[0].trim() : "Quần áo",
          color: pieces[1] ? pieces[1].trim() : "",
          service: service ? service.textContent.trim() : "",
          price: price ? Number(price.textContent.replace(/[^\d]/g, "")) : 0,
          condition: null,
        };
      });
      var next = Object.assign({}, state);
      next.orders = state.orders.slice();
      var orderId = nextId("DH-DEMO", state.orders.map(function (order) {
        return order.id;
      }));
      next.orders.unshift({
        id: orderId,
        customerId: selectedCustomer.id,
        date: new Date().toISOString().slice(0, 10),
        dueDate: dueDateISO,
        status: "Đang ghi nhận",
        total: items.reduce(function (sum, item) { return sum + item.price; }, 0),
        note: (document.getElementById("note") || {}).value || "",
        items: items,
      });
      if (saveData(next)) navigate("S10_DangGhiNhan.html", "?order=" + encodeURIComponent(orderId));
    });
    var cancel = document.querySelector(".action-bar .btn--outline");
    if (cancel) cancel.addEventListener("click", function () {
      navigate("S07_DanhSachDonHang.html");
    });
  }

  function renderOrderDetail() {
    if (!state || page !== "S10_DangGhiNhan.html") return;
    var order = findOrder(params.get("order")) || findOrder("DH-2611-0042");
    if (!order) return;
    var customer = customerById(order.customerId);
    setText("#order-code", order.id);
    setText(".order-card__head .badge", order.status);
    var metaRows = document.querySelectorAll(".order-card__row dd");
    if (metaRows.length >= 5) {
      metaRows[0].textContent = formatDate(order.date);
      metaRows[1].textContent = formatDate(order.dueDate);
      metaRows[2].textContent = money(order.total);
      metaRows[3].textContent = (session() || {}).name || "Nhân viên demo";
      metaRows[4].textContent = order.note || "";
    }
    setText(".customer__name", customer ? customer.name : "Khách hàng");
    setText(".customer__phone", customer ? customer.phone : "");
    var customerLink = document.querySelector(".customer");
    if (customerLink) {
      customerLink.setAttribute(
        "aria-label",
        "Xem thông tin khách hàng " + (customer ? customer.name : "")
      );
      setText(".customer__avatar", customer ? customer.name.slice(0, 2) : "?");
    }
    setText("#item-count", order.items.length);
    var list = document.getElementById("item-list");
    if (list) {
      list.replaceChildren();
      order.items.forEach(function (item) {
        var row = document.createElement("li");
        var link = document.createElement("a");
        link.className = "item";
        link.href = "S09_GhiNhanTinhTrang.html?order=" +
          encodeURIComponent(order.id) + "&item=" + encodeURIComponent(item.id);
        link.dataset.price = String(item.price);
        var body = document.createElement("span");
        body.className = "item__body";
        var code = document.createElement("span");
        code.className = "item__code";
        code.textContent = item.id;
        var description = document.createElement("span");
        description.className = "tag " + (item.condition ? "tag--ok" : "tag--idle");
        description.textContent = item.condition ? item.condition.status : "Chưa ghi nhận";
        var price = document.createElement("span");
        price.className = "item__price";
        price.textContent = money(item.price);
        body.appendChild(code);
        body.appendChild(description);
        link.appendChild(body);
        link.appendChild(price);
        row.appendChild(link);
        list.appendChild(row);
      });
    }
    var addSubtitle = document.querySelector("#add-dialog .modal__sub");
    if (addSubtitle) addSubtitle.textContent = "Đơn " + order.id;
    var sendConfirmation = document.querySelector(".actions .btn--primary");
    if (sendConfirmation) {
      sendConfirmation.addEventListener("click", function () {
        var current = findOrder(order.id);
        if (!current.items.length || current.items.some(function (item) {
          return !item.condition;
        })) {
          notify("Cần ghi nhận tình trạng ban đầu cho tất cả món trước khi gửi xác nhận.");
          return;
        }
        var sentAt = new Date();
        var next = Object.assign({}, state);
        next.orders = state.orders.map(function (item) {
          return item.id === current.id
            ? Object.assign({}, item, {
                status: "Chờ khách xác nhận",
                confirmationSentAt: sentAt.toISOString(),
                confirmationExpiresAt: new Date(sentAt.getTime() + 24 * 60 * 60 * 1000).toISOString(),
              })
            : item;
        });
        if (saveData(next)) {
          navigate("S11_ChoKhachXacNhan.html", "?order=" + encodeURIComponent(current.id));
        }
      });
    }
  }

  function renderPendingOrder() {
    if (!state || page !== "S11_ChoKhachXacNhan.html") return;
    var order = findOrder(params.get("order")) || findOrder("DH-2611-0057");
    if (!order) return;
    var customer = customerById(order.customerId);
    setText("#order-code", order.id);
    setText(".customer__name", customer ? customer.name : "Khách hàng");
    setText(".customer__phone", customer ? customer.phone : "");
    setText(".info-list__value--money", money(order.total));
    var orderValues = document.querySelectorAll(".order-card .info-list__value");
    if (orderValues.length >= 5) {
      orderValues[0].textContent = formatDate(order.date);
      orderValues[1].textContent = formatDate(order.dueDate);
      orderValues[2].textContent = money(order.total);
      orderValues[3].textContent = (session() || {}).name || "Nhân viên demo";
      orderValues[4].textContent = order.note || "";
    }
    var customerLink = document.querySelector(".customer-card");
    if (customerLink) {
      customerLink.setAttribute(
        "aria-label",
        "Xem khách hàng " + (customer ? customer.name : "")
      );
      setText(".customer-card .avatar", customer ? customer.name.slice(0, 2) : "?");
    }
    if (order.confirmationSentAt) {
      var requestValues = document.querySelectorAll(".request-card .info-list__value");
      if (requestValues.length >= 3) {
        requestValues[1].textContent = new Intl.DateTimeFormat("vi-VN", {
          dateStyle: "short",
          timeStyle: "short",
        }).format(new Date(order.confirmationSentAt));
        requestValues[2].textContent = new Intl.DateTimeFormat("vi-VN", {
          dateStyle: "short",
          timeStyle: "short",
        }).format(new Date(order.confirmationExpiresAt));
      }
    }
    var itemList = document.querySelector(".item-list");
    if (itemList) {
      setText(".section-label", "Danh sách món (" + order.items.length + ")");
      itemList.replaceChildren();
      order.items.forEach(function (item) {
        var row = document.createElement("li");
        row.className = "card item-card";
        var detail = document.createElement("div");
        var code = document.createElement("p");
        code.className = "item-card__code";
        code.textContent = item.id + " · " + item.type + " · " + item.color;
        var condition = document.createElement("span");
        condition.className = "badge " + (item.condition && item.condition.status === "Bất thường"
          ? "badge--abnormal"
          : "badge--normal");
        condition.textContent = item.condition ? item.condition.status : "Chưa ghi nhận";
        var price = document.createElement("p");
        price.className = "item-card__price";
        price.textContent = money(item.price);
        detail.appendChild(code);
        detail.appendChild(condition);
        row.appendChild(detail);
        row.appendChild(price);
        itemList.appendChild(row);
      });
    }
  }

  function renderComplaints() {
    if (!state || page !== "S13_DanhSachKhieuNai.html") return;
    var list = document.querySelector(".complaint-list");
    if (!list) return;
    var filter = document.getElementById("status");
    function render() {
      var value = filter ? filter.value : "";
      var items = state.complaints.filter(function (complaint) {
        if (!value) return true;
        if (value === "verify") return complaint.status === "Chờ xác minh";
        if (value === "pending") return complaint.status === "Chờ xử lý";
        if (value === "done") return complaint.status === "Đã xử lý";
        if (value === "rejected") return complaint.status === "Không hợp lệ";
        return false;
      });
      list.replaceChildren();
      items.forEach(function (complaint) {
        var li = document.createElement("li");
        var article = document.createElement("article");
        article.className = "complaint";
        var summary = document.createElement("header");
        summary.className = "card complaint__summary";
        var heading = document.createElement("div");
        heading.className = "complaint__heading";
        var code = document.createElement("h2");
        code.className = "complaint__code";
        code.textContent = complaint.id;
        var time = document.createElement("time");
        time.className = "complaint__time";
        time.textContent = formatDate(complaint.date);
        heading.appendChild(code);
        heading.appendChild(time);
        var badge = document.createElement("span");
        badge.className = "badge badge--verify";
        badge.textContent = complaint.status;
        summary.appendChild(heading);
        summary.appendChild(badge);
        var details = document.createElement("div");
        details.className = "card complaint__details";
        var info = document.createElement("p");
        info.textContent = complaint.orderId + " · " + complaint.customer + " · " + complaint.type;
        details.appendChild(info);
        if (complaint.status === "Chờ xác minh" || complaint.status === "Chờ xử lý") {
          var action = document.createElement("a");
          action.className = "btn btn--outline";
          action.href = (complaint.status === "Chờ xác minh"
            ? "S14_XacMinhKhieuNai.html"
            : "S15_PAXuLyKhieuNai.html") + "?complaint=" + encodeURIComponent(complaint.id);
          action.textContent = complaint.status === "Chờ xác minh" ? "Xác minh" : "Xử lý";
          details.appendChild(action);
        }
        article.appendChild(summary);
        article.appendChild(details);
        li.appendChild(article);
        list.appendChild(li);
      });
      if (!items.length) {
        var empty = document.createElement("li");
        empty.textContent = "Không có khiếu nại phù hợp.";
        list.appendChild(empty);
      }
    }
    if (filter) {
      filter.addEventListener("change", render);
      var form = filter.closest("form");
      if (form) form.addEventListener("submit", function (event) {
        event.preventDefault();
        render();
      });
    }
    render();
  }

  function complaintById(id) {
    return state && state.complaints.find(function (complaint) {
      return complaint.id === id;
    });
  }

  function renderComplaintDetail() {
    if (!state) return;
    var complaintId = params.get("complaint");
    if (page === "S14_XacMinhKhieuNai.html") {
      var verifyComplaint = complaintById(complaintId) || state.complaints.find(function (item) {
        return item.status === "Chờ xác minh";
      });
      if (!verifyComplaint) return;
      setText("#complaint-code", verifyComplaint.id);
      setText(".detail-card__status", verifyComplaint.status);
      setText(".content-card__text", verifyComplaint.description);
      var values = document.querySelectorAll(".detail-card .info-list__value");
      if (values.length >= 4) {
        values[0].textContent = verifyComplaint.orderId;
        values[1].textContent = verifyComplaint.customer;
        values[2].textContent = verifyComplaint.type;
        values[3].textContent = formatDate(verifyComplaint.date);
      }
      var preliminaryValues = document.querySelectorAll(".content-card .info-list__value");
      if (preliminaryValues.length >= 2) {
        preliminaryValues[0].textContent = verifyComplaint.preliminary;
        preliminaryValues[1].textContent = verifyComplaint.note;
      }
      var form = document.getElementById("verification-form");
      if (form) {
        form.addEventListener("submit", function (event) {
          event.preventDefault();
          var result = form.elements.result.value;
          var reason = form.elements.reason.value.trim();
          if (!result) {
            notify("Vui lòng chọn kết quả xác minh.");
            return;
          }
          if (!reason) {
            notify(result === "Không hợp lệ"
              ? "Vui lòng nhập lý do khiếu nại không hợp lệ."
              : "Vui lòng nhập ghi chú xác minh.");
            return;
          }
          var current = complaintById(verifyComplaint.id);
          if (!current || current.status !== "Chờ xác minh") {
            notify("Khiếu nại không còn ở trạng thái Chờ xác minh.");
            return;
          }
          var next = Object.assign({}, state);
          next.complaints = state.complaints.map(function (item) {
            if (item.id !== current.id) return item;
            return Object.assign({}, item, {
              status: result === "Hợp lệ" ? "Chờ xử lý" : "Không hợp lệ",
              verification: { result: result, note: reason },
            });
          });
          if (saveData(next)) {
            notify("Xác minh khiếu nại thành công.");
            window.setTimeout(function () { navigate("S13_DanhSachKhieuNai.html"); }, 500);
          }
        });
      }
    }
    if (page === "S15_PAXuLyKhieuNai.html") {
      var processComplaint = complaintById(complaintId) || complaintById("KN-2611-0018");
      if (!processComplaint) return;
      setText("#complaint-code", processComplaint.id);
      setText(".summary-card .status-badge span:last-child", processComplaint.status);
      setText(".reflection-text", processComplaint.description);
      var metaValues = document.querySelectorAll(".summary-card .meta-value");
      if (metaValues.length >= 6) {
        metaValues[0].textContent = processComplaint.orderId;
        metaValues[1].textContent = processComplaint.customer;
        metaValues[3].textContent = processComplaint.type;
        metaValues[4].textContent = formatDate(processComplaint.date);
      }
      var form = document.querySelector(".resolution-form");
      if (form) form.addEventListener("submit", function (event) {
        event.preventDefault();
        var method = form.elements.resolution_method.value;
        var costValue = form.elements.resolution_cost.value.trim().replace(/[,. ]/g, "");
        var cost = Number(costValue);
        if (!method) {
          notify("Vui lòng chọn hình thức xử lý.");
          return;
        }
        if (!costValue || !Number.isFinite(cost) || cost < 0) {
          notify("Chi phí không hợp lệ.");
          return;
        }
        var current = complaintById(processComplaint.id);
        if (!current || current.status !== "Chờ xử lý") {
          notify("Khiếu nại không còn ở trạng thái Chờ xử lý.");
          return;
        }
        var next = Object.assign({}, state);
        next.complaints = state.complaints.map(function (item) {
          return item.id === current.id
            ? Object.assign({}, item, {
                status: "Đã xử lý",
                resolution: {
                  method: method,
                  cost: cost,
                  note: form.elements.resolution_note.value.trim(),
                },
              })
            : item;
        });
        if (saveData(next)) {
          notify("Xử lý khiếu nại thành công.");
          window.setTimeout(function () { navigate("S13_DanhSachKhieuNai.html"); }, 500);
        }
      });
    }
  }

  function wireLeftovers() {
    if (!state) return;
    var addButton = document.querySelector(".btn-submit-primary");
    if (page === "S04_SoDoThua.html" && addButton) {
      var records = document.querySelector(".records-list");
      if (records) {
        var search = document.querySelector(".search-box__input");
        function renderRecords() {
          var query = search ? search.value.trim().toLocaleLowerCase("vi") : "";
          var matches = state.leftovers.filter(function (leftover) {
            return !query ||
              (leftover.id + " " + leftover.description).toLocaleLowerCase("vi").indexOf(query) !== -1;
          });
          records.replaceChildren();
          matches.forEach(function (leftover) {
            var card = document.createElement("article");
            card.className = "record-card";
            var header = document.createElement("div");
            header.className = "record-card__header";
            var meta = document.createElement("div");
            meta.className = "record-card__meta";
            var code = document.createElement("strong");
            code.className = "record-card__code";
            code.textContent = leftover.id;
            var time = document.createElement("span");
            time.className = "record-card__time";
            time.textContent = new Intl.DateTimeFormat("vi-VN", {
              dateStyle: "short",
              timeStyle: "short",
            }).format(new Date(leftover.date));
            meta.appendChild(code);
            meta.appendChild(time);
            var status = document.createElement("span");
            status.className = "status-badge status-badge--stored";
            status.textContent = leftover.status;
            header.appendChild(meta);
            header.appendChild(status);
            var body = document.createElement("div");
            body.className = "record-card__body";
            var info = document.createElement("div");
            info.className = "record-card__info";
            var description = document.createElement("p");
            description.className = "record-card__desc";
            description.textContent = leftover.description;
            var location = document.createElement("p");
            location.className = "record-card__source";
            location.textContent = leftover.location || "Chưa ghi nhận vị trí lưu kho";
            var detailLink = document.createElement("a");
            detailLink.href = "#";
            detailLink.className = "record-card__link";
            detailLink.textContent = "Xem chi tiết →";
            detailLink.addEventListener("click", function (event) {
              event.preventDefault();
              notify("Màn hình chi tiết đồ thừa chưa có trong phạm vi hiện tại.");
            });
            info.appendChild(description);
            info.appendChild(location);
            info.appendChild(detailLink);
            body.appendChild(info);
            card.appendChild(header);
            card.appendChild(body);
            records.appendChild(card);
          });
          if (!matches.length) {
            var empty = document.createElement("p");
            empty.textContent = "Không tìm thấy đồ thừa phù hợp.";
            records.appendChild(empty);
          }
        }
        if (search) search.addEventListener("input", renderRecords);
        renderRecords();
      }
      addButton.addEventListener("click", function () {
        navigate("S05_ThemDoThua.html");
      });
    }
    if (page === "S05_ThemDoThua.html") {
      var form = document.querySelector(".main-form");
      var submit = form && form.querySelector('[type="submit"]');
      var continueButton = form && form.querySelector(".btn-outline");
      var cancel = form && form.querySelector(".btn-text");
      var picker = createPhotoPicker(
        document.getElementById("leftover-photo-input"),
        document.querySelector(".preview-image-wrapper"),
        document.querySelector(".count-badge"),
        document.getElementById("leftover-camera"),
        document.getElementById("leftover-gallery")
      );
      var deleteImage = document.querySelector(".btn-delete-img");
      if (deleteImage) deleteImage.addEventListener("click", function () {
        picker.clear();
        var empty = document.getElementById("leftover-photo-empty");
        if (empty) empty.hidden = false;
      });
      function saveLeftover(continueAdding) {
        var description = document.getElementById("description").value.trim();
        if (!description) {
          notify("Vui lòng nhập mô tả đặc điểm.");
          return;
        }
        var photos = picker.getData();
        if (photos === null) {
          notify("Ảnh đang được xử lý. Vui lòng đợi rồi lưu lại.");
          return;
        }
        if (!photos.length) {
          notify("Đồ thừa cần có ít nhất một ảnh minh chứng.");
          return;
        }
        if (!withinPhotoLimit(photos)) return;
        var next = Object.assign({}, state);
        next.leftovers = state.leftovers.slice();
        next.leftovers.unshift({
          id: nextId("DT-DEMO", state.leftovers.map(function (item) { return item.id; })),
          description: description,
          location: document.getElementById("storage-location").value.trim(),
          note: document.getElementById("notes").value.trim(),
          date: new Date().toISOString(),
          status: "Lưu kho",
          photos: photos,
        });
        if (!saveData(next)) return;
        notify("Thêm đồ thừa thành công.");
        if (continueAdding) navigate("S06_SauLuuVaThemTiep.html");
        else navigate("S04_SoDoThua.html");
      }
      if (form) form.addEventListener("submit", function (event) {
        event.preventDefault();
        saveLeftover(false);
      });
      if (continueButton) continueButton.addEventListener("click", function () {
        saveLeftover(true);
      });
      if (cancel) cancel.addEventListener("click", function () {
        navigate("S04_SoDoThua.html");
      });
    }
    if (page === "S06_SauLuuVaThemTiep.html") {
      var nextForm = document.getElementById("leftover-form");
      var saveMore = document.querySelector(".action-bar .btn:not(.btn--primary)");
      var close = document.querySelector(".action-bar .btn:last-child");
      var nextPicker = createPhotoPicker(
        document.getElementById("leftover-photo-input"),
        document.getElementById("leftover-photo-preview"),
        document.getElementById("leftover-photo-count"),
        document.getElementById("leftover-camera"),
        document.getElementById("leftover-gallery")
      );
      function saveMoreItem(keepOpen) {
        var descriptionInput = document.getElementById("desc");
        if (!descriptionInput.value.trim()) {
          notify("Vui lòng nhập mô tả đặc điểm.");
          descriptionInput.focus();
          return;
        }
        var photos = nextPicker.getData();
        if (photos === null) {
          notify("Ảnh đang được xử lý. Vui lòng đợi rồi lưu lại.");
          return;
        }
        if (!photos.length) {
          notify("Đồ thừa cần có ít nhất một ảnh minh chứng.");
          return;
        }
        if (!withinPhotoLimit(photos)) return;
        var copy = Object.assign({}, state);
        copy.leftovers = state.leftovers.slice();
        copy.leftovers.unshift({
          id: nextId("DT-DEMO", state.leftovers.map(function (item) { return item.id; })),
          description: descriptionInput.value.trim(),
          location: document.getElementById("location").value.trim(),
          note: document.getElementById("note").value.trim(),
          date: new Date().toISOString(),
          status: "Lưu kho",
          photos: photos,
        });
        if (!saveData(copy)) return;
        notify("Thêm đồ thừa thành công.");
        if (keepOpen) {
          nextForm.reset();
          nextPicker.clear();
        }
        else navigate("S04_SoDoThua.html");
      }
      if (nextForm) nextForm.addEventListener("submit", function (event) {
        event.preventDefault();
        saveMoreItem(false);
      });
      if (saveMore) saveMore.addEventListener("click", function () {
        saveMoreItem(true);
      });
      if (close) close.addEventListener("click", function () {
        navigate("S04_SoDoThua.html");
      });
    }
  }

  function wireConditionEntry() {
    if (page === "S08_ChuaGhiNhan.html") {
      var button = document.querySelector(".action-bar .btn--primary");
      if (button) button.addEventListener("click", function () {
        navigate("S09_GhiNhanTinhTrang.html?order=DH-2611-0051&item=QA-0210");
      });
    }
    if (page === "S09_GhiNhanTinhTrang.html") {
      var selectedOrder = findOrder(params.get("order"));
      var selectedItem = selectedOrder && selectedOrder.items.find(function (item) {
        return item.id === params.get("item");
      });
      if (selectedOrder && selectedItem) {
        setText("#item-title", selectedItem.id + " · " + selectedItem.type);
        var itemValues = document.querySelectorAll(".item-card__row dd");
        if (itemValues.length >= 2) {
          itemValues[0].textContent = selectedItem.color;
          itemValues[1].textContent = selectedOrder.id;
        }
        if (selectedItem.condition) {
          var condition = selectedItem.condition;
          var normalRadio = document.querySelector('input[name="status"][value="normal"]');
          var abnormalRadio = document.querySelector('input[name="status"][value="abnormal"]');
          if (normalRadio) normalRadio.checked = condition.status === "Bình thường";
          if (abnormalRadio) abnormalRadio.checked = condition.status === "Bất thường";
          var conditionFields = {
            "abnormal-type": condition.abnormalType,
            "abnormal-desc": condition.description,
            "abnormal-pos": condition.position,
            "risk-desc": condition.riskDescription,
            note: condition.note,
          };
          Object.keys(conditionFields).forEach(function (id) {
            var field = document.getElementById(id);
            if (field) field.value = conditionFields[id] || "";
          });
          var riskToggle = document.querySelector('input[name="risk"]');
          if (riskToggle) riskToggle.checked = Boolean(condition.risk);
          window.addEventListener("load", function () {
            if (window.LaundryPhotos) window.LaundryPhotos.loadData(condition.photos || []);
          });
        }
      }
      var discard = document.getElementById("discard-confirm");
      if (discard) discard.addEventListener("click", function () {
        var orderId = params.get("order");
        navigate(
          "S10_DangGhiNhan.html",
          orderId ? "?order=" + encodeURIComponent(orderId) : ""
        );
      });
    }
  }

  window.LaundryDemo = {
    notify: notify,
    getOrder: findOrder,
    getItem: function (orderId, itemId) {
      var order = findOrder(orderId);
      return order && order.items.find(function (item) { return item.id === itemId; });
    },
    addGarment: function (item) {
      var orderId = params.get("order") || "DH-2611-0042";
      var order = findOrder(orderId);
      if (!order) {
        notify("Không tìm thấy đơn hàng để thêm quần áo.");
        return false;
      }
      var next = Object.assign({}, state);
      next.orders = state.orders.map(function (current) {
        if (current.id !== orderId) return current;
        var items = current.items.concat([item]);
        return Object.assign({}, current, {
          items: items,
          total: items.reduce(function (sum, garment) { return sum + garment.price; }, 0),
        });
      });
      return saveData(next);
    },
    nextGarmentId: function () {
      return nextId("QA", allGarmentIds());
    },
    saveCondition: function (condition) {
      var order = findOrder(condition.orderId);
      if (!order) {
        notify("Không tìm thấy đơn hàng của món quần áo.");
        return false;
      }
      var incomingBytes = condition.photos.reduce(function (sum, photo) {
        return sum + (Number(photo.size) || 0);
      }, 0);
      var storedBytes = 0;
      state.orders.forEach(function (currentOrder) {
        currentOrder.items.forEach(function (item) {
          if (item.id === condition.itemId && currentOrder.id === condition.orderId) return;
          if (item.condition && item.condition.photos) {
            item.condition.photos.forEach(function (photo) {
              storedBytes += Number(photo.size) || 0;
            });
          }
        });
      });
      state.leftovers.forEach(function (leftover) {
        (leftover.photos || []).forEach(function (photo) {
          storedBytes += Number(photo.size) || 0;
        });
      });
      if (storedBytes + incomingBytes > 2 * 1024 * 1024) {
        notify("Tổng dung lượng ảnh lưu cục bộ không được vượt quá 2 MB.");
        return false;
      }
      var next = Object.assign({}, state);
      next.orders = state.orders.map(function (current) {
        if (current.id !== order.id) return current;
        return Object.assign({}, current, {
          items: current.items.map(function (item) {
            return item.id === condition.itemId
              ? Object.assign({}, item, { condition: condition })
              : item;
          }),
        });
      });
      return saveData(next);
    },
  };

  if (!state) return;
  requireSession();
  wireLogin();
  wireLogout();
  wireHome();
  wireBackButtons();
  wireUnavailableTargets();
  wireOrdersList();
  wireCreateOrder();
  renderOrderDetail();
  renderPendingOrder();
  renderComplaints();
  renderComplaintDetail();
  wireLeftovers();
  wireConditionEntry();
})();
