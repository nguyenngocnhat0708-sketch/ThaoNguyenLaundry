(function () {
  "use strict";

  var page = window.location.pathname.split("/").pop();
  var params = new URLSearchParams(window.location.search);
  var api = window.LaundryDemo;
  var listPage = "KhieuNai1(NhanVien).html";
  var orderPage = "KhieuNai2(NhanVien).html";
  var formPage = "KhieuNai3(NhanVien).html";

  if (!api) {
    throw new Error("Không thể khởi tạo chức năng khiếu nại nhân viên.");
  }

  function navigate(url) {
    window.location.href = url;
  }

  function dateText(value) {
    var date = new Date(value);
    return isNaN(date.getTime())
      ? String(value || "")
      : new Intl.DateTimeFormat("vi-VN").format(date);
  }

  function moneyText(value) {
    return new Intl.NumberFormat("vi-VN").format(Number(value) || 0) + " ₫";
  }

  function makeOrderUrl(orderId) {
    return orderPage + "?order=" + encodeURIComponent(orderId);
  }

  function makeFormUrl(orderId, itemIds) {
    var query = new URLSearchParams();
    query.set("order", orderId);
    query.set("items", itemIds.join(","));
    return formPage + "?" + query.toString();
  }

  function makeOrderSelectionUrl(orderId, itemIds) {
    var query = new URLSearchParams();
    query.set("order", orderId);
    query.set("items", itemIds.join(","));
    return orderPage + "?" + query.toString();
  }

  function statusClass(status) {
    if (status === "Hoàn tất" || status === "Đã giao") {
      return "status-badge--completed";
    }
    if (status === "Đã hủy") return "status-badge--cancelled";
    return "status-badge--processing";
  }

  function appendOrderCard(list, order) {
    var customer = api.getCustomer(order.customerId);
    var link = document.createElement("a");
    link.className = "order-card";
    link.href = makeOrderUrl(order.id);

    var left = document.createElement("span");
    left.className = "order-card__left";
    var code = document.createElement("strong");
    code.className = "order-card__code";
    code.textContent = order.id;
    var customerLine = document.createElement("span");
    customerLine.className = "order-card__customer";
    customerLine.textContent =
      (customer ? customer.name : "Khách hàng") + " · " + dateText(order.date);
    left.appendChild(code);
    left.appendChild(customerLine);

    var right = document.createElement("span");
    right.className = "order-card__right";
    var statusGroup = document.createElement("span");
    statusGroup.className = "order-card__status-group";
    var amount = document.createElement("span");
    amount.className = "order-card__amount";
    amount.textContent = moneyText(order.total);
    var badge = document.createElement("span");
    badge.className = "status-badge " + statusClass(order.status);
    var dot = document.createElement("span");
    dot.className = "status-badge__dot";
    dot.setAttribute("aria-hidden", "true");
    var statusText = document.createElement("span");
    statusText.textContent = order.status;
    badge.appendChild(dot);
    badge.appendChild(statusText);
    statusGroup.appendChild(amount);
    statusGroup.appendChild(badge);

    var chevron = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    chevron.classList.add("order-card__chevron");
    chevron.setAttribute("width", "18");
    chevron.setAttribute("height", "18");
    chevron.setAttribute("viewBox", "0 0 24 24");
    chevron.setAttribute("fill", "none");
    chevron.setAttribute("stroke", "currentColor");
    chevron.setAttribute("stroke-width", "2");
    chevron.setAttribute("stroke-linecap", "round");
    chevron.setAttribute("stroke-linejoin", "round");
    chevron.setAttribute("aria-hidden", "true");
    var chevronPath = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    chevronPath.setAttribute("points", "9 18 15 12 9 6");
    chevron.appendChild(chevronPath);
    right.appendChild(statusGroup);
    right.appendChild(chevron);

    link.appendChild(left);
    link.appendChild(right);
    list.appendChild(link);
  }

  function wireOrderList() {
    var list = document.getElementById("orders-list");
    var search = document.querySelector(".search-box__input");
    var count = document.getElementById("order-count");
    if (!list || !count) return;

    var orders = api.getOrders().filter(function (order) {
      return Array.isArray(order.items) && order.items.length > 0;
    }).sort(function (left, right) {
      return new Date(right.date) - new Date(left.date);
    });

    function render() {
      var query = search ? search.value.trim().toLocaleLowerCase("vi") : "";
      var matches = orders.filter(function (order) {
        var customer = api.getCustomer(order.customerId);
        var text = [
          order.id,
          customer && customer.name,
          customer && customer.phone,
        ].join(" ").toLocaleLowerCase("vi");
        return !query || text.indexOf(query) !== -1;
      });

      list.replaceChildren();
      count.textContent = matches.length + " đơn hàng";
      if (!matches.length) {
        var empty = document.createElement("p");
        empty.className = "list-empty";
        empty.textContent = "Không tìm thấy đơn hàng có món phù hợp.";
        list.appendChild(empty);
        return;
      }
      matches.forEach(function (order) {
        appendOrderCard(list, order);
      });
    }

    if (search) search.addEventListener("input", render);
    render();

    if (params.get("submitted") === "1") {
      api.notify("Đã gửi khiếu nại cho Chủ cửa hàng.");
    }
  }

  function appendGarmentIcon(container) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "20");
    svg.setAttribute("height", "20");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute(
      "d",
      "M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"
    );
    svg.appendChild(path);
    container.appendChild(svg);
  }

  function renderOrderDetail() {
    var order = api.getOrder(params.get("order"));
    var code = document.getElementById("order-code");
    var itemList = document.querySelector(".items-list");
    var createButton = document.getElementById("create-complaint");
    if (!code || !itemList || !createButton) return;

    if (!order) {
      code.textContent = "Không tìm thấy đơn hàng";
      itemList.replaceChildren();
      createButton.disabled = true;
      api.notify("Không tìm thấy đơn hàng trong dữ liệu chung.");
      return;
    }

    var customer = api.getCustomer(order.customerId);
    var values = document.querySelectorAll(".order-info-card .info-value");
    code.textContent = order.id;
    var badge = document.querySelector(".order-info-card .status-badge");
    if (badge) {
      badge.className = "status-badge " + statusClass(order.status);
      var badgeText = badge.querySelector("span:last-child");
      if (badgeText) badgeText.textContent = order.status;
    }
    if (values.length >= 5) {
      values[0].textContent = dateText(order.date);
      values[1].textContent = dateText(order.dueDate);
      values[2].textContent = moneyText(order.total);
      values[3].textContent = String(order.items.length);
      values[4].textContent = order.note || "—";
    }

    var customerLink = document.querySelector(".customer-card__link");
    if (customerLink) {
      customerLink.setAttribute(
        "aria-label",
        "Thông tin khách hàng " + (customer ? customer.name : "")
      );
      var avatar = customerLink.querySelector(".customer-avatar");
      var name = customerLink.querySelector(".customer-name");
      var phone = customerLink.querySelector(".customer-phone");
      if (avatar) avatar.textContent = customer ? customer.name.slice(0, 2) : "?";
      if (name) name.textContent = customer ? customer.name : "Khách hàng";
      if (phone) phone.textContent = customer ? customer.phone : "";
    }

    var selectedIds = (params.get("items") || "").split(",").filter(Boolean);
    itemList.replaceChildren();
    var heading = document.querySelector(".section-heading");
    if (heading) heading.textContent = "DANH SÁCH MÓN (" + order.items.length + ")";
    order.items.forEach(function (item) {
      var label = document.createElement("label");
      label.className = "item-card";
      var checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "item-checkbox";
      checkbox.name = "complaint-item";
      checkbox.value = item.id;
      checkbox.checked = selectedIds.indexOf(item.id) !== -1;
      var checkboxIcon = document.createElement("span");
      checkboxIcon.className = "custom-checkbox";
      checkboxIcon.setAttribute("aria-hidden", "true");
      var check = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      check.setAttribute("width", "14");
      check.setAttribute("height", "14");
      check.setAttribute("viewBox", "0 0 24 24");
      check.setAttribute("fill", "none");
      check.setAttribute("stroke", "currentColor");
      check.setAttribute("stroke-width", "3");
      check.setAttribute("stroke-linecap", "round");
      check.setAttribute("stroke-linejoin", "round");
      var checkPath = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
      checkPath.setAttribute("points", "20 6 9 17 4 12");
      check.appendChild(checkPath);
      checkboxIcon.appendChild(check);

      var icon = document.createElement("span");
      icon.className = "item-icon-box";
      icon.setAttribute("aria-hidden", "true");
      appendGarmentIcon(icon);
      var details = document.createElement("span");
      details.className = "item-details";
      var itemName = document.createElement("strong");
      itemName.className = "item-name";
      itemName.textContent = item.type + " · " + item.color;
      var itemMeta = document.createElement("span");
      itemMeta.className = "item-sub";
      itemMeta.textContent = item.id + " · " + item.service;
      details.appendChild(itemName);
      details.appendChild(itemMeta);
      var price = document.createElement("span");
      price.className = "item-price";
      price.textContent = moneyText(item.price);
      label.appendChild(checkbox);
      label.appendChild(checkboxIcon);
      label.appendChild(icon);
      label.appendChild(details);
      label.appendChild(price);
      itemList.appendChild(label);
    });

    createButton.disabled = order.items.length === 0;
    createButton.addEventListener("click", function () {
      var itemIds = Array.prototype.slice.call(
        itemList.querySelectorAll('input[name="complaint-item"]:checked')
      ).map(function (input) {
        return input.value;
      });
      if (!itemIds.length) {
        api.notify("Vui lòng chọn ít nhất một món bị phản ánh.");
        return;
      }
      navigate(makeFormUrl(order.id, itemIds));
    });
  }

  function renderComplaintForm() {
    var orderId = params.get("order");
    var order = api.getOrder(orderId);
    var requestedIds = (params.get("items") || "").split(",").filter(Boolean);
    var form = document.getElementById("create-complaint-form");
    var itemList = document.getElementById("reported-items");
    var allItemsList = document.querySelector(".order-items-preview .order-items-list");
    var submit = document.querySelector(".btn-primary-submit");
    if (!form || !itemList || !allItemsList || !submit) return;

    var selectedItems = order
      ? order.items.filter(function (item) {
          return requestedIds.indexOf(item.id) !== -1;
        })
      : [];
    var customer = order && api.getCustomer(order.customerId);
    var orderInput = document.getElementById("order-code");
    var summaryName = document.querySelector(".customer-summary-box__name");
    var summaryMeta = document.querySelector(".customer-summary-box__meta");
    var back = document.getElementById("back-to-items");
    var cancel = document.getElementById("cancel-complaint");
    var returnUrl = order ? makeOrderSelectionUrl(order.id, selectedItems.map(function (item) {
      return item.id;
    })) : orderPage;

    if (orderInput) orderInput.value = order ? order.id : "";
    if (summaryName) {
      summaryName.textContent = customer ? customer.name : "Không tìm thấy khách hàng";
    }
    if (summaryMeta) {
      summaryMeta.textContent = order
        ? order.id + " · " + (customer ? customer.phone : "")
        : "Không tìm thấy đơn hàng trong dữ liệu chung.";
    }
    if (back) back.href = returnUrl;
    if (cancel) {
      cancel.addEventListener("click", function () {
        navigate(returnUrl);
      });
    }

    var preliminaryCard = document.getElementById("preliminary-check-card");
    var complaintTypeInputs = Array.prototype.slice.call(
      form.querySelectorAll('input[name="complaint_type"]')
    );
    var checkResultInputs = Array.prototype.slice.call(
      form.querySelectorAll('input[name="check_result"]')
    );

    function syncPreliminaryCheck() {
      var isDamage = form.elements.complaint_type.value === "damage";
      if (preliminaryCard) preliminaryCard.hidden = !isDamage;
      checkResultInputs.forEach(function (input) {
        input.disabled = !isDamage;
        input.required = isDamage;
      });
      var checkNote = form.elements.check_note;
      if (checkNote) checkNote.disabled = !isDamage;
    }

    complaintTypeInputs.forEach(function (input) {
      input.addEventListener("change", syncPreliminaryCheck);
    });
    syncPreliminaryCheck();

    itemList.replaceChildren();
    selectedItems.forEach(function (item) {
      var row = document.createElement("li");
      row.className = "order-item-row";
      var code = document.createElement("span");
      code.className = "order-item-row__code";
      code.textContent = item.id;
      var name = document.createElement("span");
      name.className = "order-item-row__name";
      name.textContent = item.type + " · " + item.color;
      row.appendChild(code);
      row.appendChild(name);
      itemList.appendChild(row);
    });
    allItemsList.replaceChildren();
    if (order) {
      order.items.forEach(function (item) {
        var row = document.createElement("li");
        row.className = "order-item-row";
        var code = document.createElement("span");
        code.className = "order-item-row__code";
        code.textContent = item.id;
        var name = document.createElement("span");
        name.className = "order-item-row__name";
        name.textContent = item.type + " · " + item.color;
        row.appendChild(code);
        row.appendChild(name);
        allItemsList.appendChild(row);
      });
    }

    if (!order || !selectedItems.length) {
      var empty = document.createElement("li");
      empty.className = "order-item-row";
      empty.textContent = "Không có đơn hàng hoặc món hợp lệ được chọn.";
      itemList.appendChild(empty);
      submit.disabled = true;
      return;
    }

    submit.disabled = false;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var description = form.elements.reflection_desc.value.trim();
      if (!description) {
        api.notify("Vui lòng nhập mô tả phản ánh.");
        form.elements.reflection_desc.focus();
        return;
      }

      var type = form.elements.complaint_type.value === "missing_mixup"
        ? "Thất lạc/Nhầm đồ"
        : "Hư hỏng";
      var isDamage = form.elements.complaint_type.value === "damage";
      var preliminary = isDamage
        ? (form.elements.check_result.value === "matched" ? "Khớp" : "Không khớp")
        : null;
      var user = api.getCurrentUser();
      if (!user) {
        api.notify("Phiên đăng nhập không hợp lệ. Vui lòng đăng nhập lại.");
        return;
      }
      var saved = api.addComplaint({
        orderId: order.id,
        customer: customer ? customer.name : "Khách hàng",
        createdBy: user.name,
        items: selectedItems.map(function (item) {
          return {
            id: item.id,
            type: item.type,
            color: item.color,
            service: item.service,
            price: item.price,
          };
        }),
        type: type,
        date: new Date().toISOString(),
        status: "Chờ xác minh",
        description: description,
        preliminary: preliminary,
        note: isDamage ? form.elements.check_note.value.trim() : "",
      });
      if (saved) {
        navigate(listPage + "?submitted=1");
      }
    });
  }

  if (page === listPage) wireOrderList();
  if (page === orderPage) renderOrderDetail();
  if (page === formPage) renderComplaintForm();
})();
