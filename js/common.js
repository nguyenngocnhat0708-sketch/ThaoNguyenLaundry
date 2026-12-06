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
      Object.assign(state, next);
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

  function localDateISO(date) {
    var value = date || new Date();
    var year = value.getFullYear();
    var month = String(value.getMonth() + 1).padStart(2, "0");
    var day = String(value.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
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

  window.LaundryAppCore = {
    DATA_KEY: DATA_KEY,
    SESSION_KEY: SESSION_KEY,
    DEMO_USERS: DEMO_USERS,
    state: state,
    page: page,
    params: params,
    notify: notify,
    saveData: saveData,
    customerById: customerById,
    findOrder: findOrder,
    nextId: nextId,
    allGarmentIds: allGarmentIds,
    session: session,
    homeFor: homeFor,
    navigate: navigate,
    requireSession: requireSession,
    setText: setText,
    money: money,
    escapeText: escapeText,
    formatDate: formatDate,
    parseVietnamDate: parseVietnamDate,
    localDateISO: localDateISO,
    createPhotoPicker: createPhotoPicker,
    withinPhotoLimit: withinPhotoLimit,
  };
  window.LaundryAppModules = {};
  window.LaundryApp = {
    start: function () {
      if (!state) return;
      var modules = window.LaundryAppModules;
      requireSession();
      modules.auth.wireLogin();
      modules.auth.wireLogout();
      modules.auth.wireHome();
      modules.auth.wireBackButtons();
      modules.auth.wireUnavailableTargets();
      modules.orders.wireOrdersList();
      modules.orders.wireCreateOrder();
      modules.orders.renderOrderDetail();
      modules.orders.renderPendingOrder();
      modules.complaints.renderComplaints();
      modules.complaints.renderComplaintDetail();
      modules.leftovers.wireLeftovers();
      modules.conditions.wireConditionEntry();
      modules.conditions.wireConditionLookupList();
      modules.conditions.wireConditionLookupDetail();
      modules.customers.wireCustomers();
    },
  };
})();
