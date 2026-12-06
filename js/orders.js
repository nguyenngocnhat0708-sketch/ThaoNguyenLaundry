(function () {
  "use strict";
  var core = window.LaundryAppCore;
  var state = core.state;
  var page = core.page;
  var params = core.params;
  var notify = core.notify;
  var navigate = core.navigate;
  var session = core.session;
  var customerById = core.customerById;
  var findOrder = core.findOrder;
  var nextId = core.nextId;
  var allGarmentIds = core.allGarmentIds;
  var saveData = core.saveData;
  var setText = core.setText;
  var money = core.money;
  var formatDate = core.formatDate;
  var parseVietnamDate = core.parseVietnamDate;
  var localDateISO = core.localDateISO;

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
    var createdDate = document.getElementById("created-date");
    var today = new Date();
    if (createdDate) {
      createdDate.dateTime = localDateISO(today);
      createdDate.textContent = formatDate(today);
    }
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
    var garmentDialog = document.getElementById("garment-dialog");
    var garmentForm = document.getElementById("garment-form");
    var garmentList = document.getElementById("new-order-garments");
    var garmentEmpty = document.getElementById("new-order-garments-empty");
    var garmentCount = document.getElementById("garments-title");
    var garmentTotal = document.getElementById("new-order-total");
    var openGarment = document.getElementById("open-add-garment");
    var closeGarment = document.getElementById("close-garment-dialog");
    var cancelGarment = document.getElementById("cancel-garment-dialog");
    var garmentService = document.getElementById("garment-service");
    var garmentPrice = document.getElementById("garment-price");

    function refreshGarmentSummary() {
      var rows = garmentList ? garmentList.querySelectorAll(".garment") : [];
      var total = 0;
      rows.forEach(function (row) {
        total += Number(row.dataset.price) || 0;
      });
      if (garmentCount) garmentCount.textContent = "Quần áo của đơn (" + rows.length + ")";
      if (garmentTotal) garmentTotal.textContent = money(total);
      if (garmentEmpty) garmentEmpty.hidden = rows.length !== 0;
    }

    function closeGarmentDialog() {
      if (garmentDialog && garmentDialog.open) garmentDialog.close();
    }

    if (garmentService && garmentPrice) {
      garmentService.addEventListener("change", function () {
        garmentPrice.value = garmentService.value.split("|")[0];
      });
    }
    if (openGarment && garmentDialog) {
      openGarment.addEventListener("click", function () {
        if (garmentForm) garmentForm.reset();
        if (garmentPrice) garmentPrice.value = "12000";
        garmentDialog.showModal();
      });
    }
    if (closeGarment) closeGarment.addEventListener("click", closeGarmentDialog);
    if (cancelGarment) cancelGarment.addEventListener("click", closeGarmentDialog);
    if (garmentDialog) {
      garmentDialog.addEventListener("click", function (event) {
        if (event.target === garmentDialog) closeGarmentDialog();
      });
    }
    if (garmentForm) {
      garmentForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var type = garmentForm.elements.type.value.trim();
        var color = garmentForm.elements.color.value.trim();
        var serviceParts = garmentForm.elements.service.value.split("|");
        var serviceName = serviceParts[1] || "";
        var price = Number(garmentForm.elements.price.value);
        if (!type || !color || !Number.isFinite(price) || price < 0) {
          notify("Vui lòng nhập đầy đủ loại quần áo, màu sắc và đơn giá.");
          return;
        }

        var row = document.createElement("li");
        row.className = "garment";
        row.dataset.price = String(price);
        row.innerHTML =
          '<span class="icon-tile icon-tile--sm" aria-hidden="true"><svg><use href="#icon-shirt"/></svg></span>' +
          '<div><p class="garment__name"></p><p class="garment__service"></p></div>' +
          '<p class="garment__price"></p>';
        row.querySelector(".garment__name").textContent = type + " · " + color;
        row.querySelector(".garment__service").textContent = serviceName;
        row.querySelector(".garment__price").textContent = money(price);
        garmentList.appendChild(row);
        refreshGarmentSummary();
        closeGarmentDialog();
      });
    }
    refreshGarmentSummary();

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
        date: localDateISO(new Date()),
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

  window.LaundryAppModules.orders = {
    wireOrdersList: wireOrdersList,
    wireCreateOrder: wireCreateOrder,
    renderOrderDetail: renderOrderDetail,
    renderPendingOrder: renderPendingOrder
  };
})();
