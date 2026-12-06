(function () {
  "use strict";
  var core = window.LaundryAppCore;
  var state = core.state;
  var page = core.page;
  var params = core.params;
  var notify = core.notify;
  var session = core.session;
  var navigate = core.navigate;
  var findOrder = core.findOrder;
  var customerById = core.customerById;
  var allGarmentIds = core.allGarmentIds;
  var nextId = core.nextId;
  var saveData = core.saveData;
  var setText = core.setText;

  function formatDateTime(value) {
    if (!value) return "Chưa có dữ liệu";
    var date = new Date(value);
    if (isNaN(date.getTime())) return "Chưa có dữ liệu";
    return new Intl.DateTimeFormat("vi-VN", {
      dateStyle: "short",
      timeStyle: "short",
    }).format(date);
  }

  function textOrUnavailable(value) {
    return value == null || value === "" ? "Chưa có dữ liệu" : String(value);
  }

  function getConditionEntries() {
    var entries = [];
    if (!state) return entries;
    state.orders.forEach(function (order, orderIndex) {
      order.items.forEach(function (item) {
        if (!item.condition) return;
        entries.push({
          order: order,
          item: item,
          customer: customerById(order.customerId),
          orderIndex: orderIndex,
        });
      });
    });
    return entries;
  }

  function createElement(tagName, className, text) {
    var element = document.createElement(tagName);
    if (className) element.className = className;
    if (text != null) element.textContent = text;
    return element;
  }

  function statusClass(status) {
    if (status === "Bình thường") return "status-badge--normal";
    if (status === "Bất thường") return "status-badge--abnormal";
    return "status-badge--slate";
  }

  function renderConditionCard(entry) {
    var item = entry.item;
    var order = entry.order;
    var condition = item.condition;
    var customerName = entry.customer ? entry.customer.name : "Chưa có dữ liệu khách hàng";
    var link = createElement("a", "condition-card");
    link.href = "TraCuuTinhTrang_2.html?order=" +
      encodeURIComponent(order.id) + "&item=" + encodeURIComponent(item.id);
    link.setAttribute("aria-label", "Xem tình trạng món " + item.id + " trong đơn " + order.id);

    var top = createElement("div", "condition-card__top");
    var itemInfo = createElement("div", "condition-card__item-info");
    itemInfo.appendChild(createElement("strong", "condition-card__code", item.id));
    itemInfo.appendChild(createElement(
      "span",
      "condition-card__desc",
      [item.type, item.color].filter(Boolean).join(" · ") || "Chưa có dữ liệu món"
    ));

    var statusColumn = createElement("div", "condition-card__status-col");
    statusColumn.appendChild(createElement(
      "span",
      "condition-card__clock",
      condition.updatedAt ? formatDateTime(condition.updatedAt) : "Chưa có thời gian"
    ));
    var badge = createElement("span", "status-badge " + statusClass(condition.status));
    badge.appendChild(createElement("span", "status-badge__dot"));
    badge.lastChild.setAttribute("aria-hidden", "true");
    badge.appendChild(createElement("span", "", textOrUnavailable(condition.status)));
    statusColumn.appendChild(badge);

    var chevron = createElement("span", "condition-card__chevron", "›");
    chevron.setAttribute("aria-hidden", "true");
    top.appendChild(itemInfo);
    top.appendChild(statusColumn);
    top.appendChild(chevron);
    link.appendChild(top);

    var bottom = createElement("div", "condition-card__bottom");
    bottom.appendChild(createElement(
      "p",
      "condition-card__line",
      order.id + " · " + customerName
    ));
    bottom.appendChild(createElement(
      "p",
      "condition-card__line",
      "Ghi nhận: " + formatDateTime(condition.updatedAt)
    ));
    var risk = typeof condition.risk === "boolean"
      ? (condition.risk ? "Có" : "Không")
      : "Chưa có dữ liệu";
    var riskDescription = condition.risk && condition.riskDescription
      ? " · " + condition.riskDescription
      : "";
    bottom.appendChild(createElement(
      "p",
      "condition-card__line",
      "Rủi ro: " + risk + riskDescription
    ));
    link.appendChild(bottom);
    return link;
  }

  function wireConditionLookupList() {
    if (page !== "TraCuuTinhTrang_1.html") return;
    var list = document.getElementById("condition-list");
    var input = document.getElementById("condition-search");
    var summary = document.getElementById("condition-summary");
    var empty = document.getElementById("condition-empty");
    if (!list || !input || !summary || !empty) return;

    var entries = getConditionEntries();
    entries.sort(function (left, right) {
      var leftTime = Date.parse(left.item.condition.updatedAt);
      var rightTime = Date.parse(right.item.condition.updatedAt);
      var leftHasTime = !isNaN(leftTime);
      var rightHasTime = !isNaN(rightTime);
      if (leftHasTime && rightHasTime) return rightTime - leftTime;
      if (leftHasTime) return -1;
      if (rightHasTime) return 1;
      return left.orderIndex - right.orderIndex;
    });

    function render() {
      var query = input.value.trim().toLocaleUpperCase("vi-VN");
      var visibleEntries = entries.filter(function (entry) {
        return !query ||
          entry.order.id.toLocaleUpperCase("vi-VN").indexOf(query) !== -1 ||
          entry.item.id.toLocaleUpperCase("vi-VN").indexOf(query) !== -1;
      });
      list.replaceChildren();
      visibleEntries.forEach(function (entry) {
        list.appendChild(renderConditionCard(entry));
      });
      summary.textContent = query
        ? visibleEntries.length + " kết quả phù hợp"
        : entries.length + " món đã ghi nhận";
      empty.hidden = visibleEntries.length > 0;
      if (visibleEntries.length === 0) {
        empty.textContent = query
          ? "Không tìm thấy tình trạng phù hợp với mã đơn hoặc mã món."
          : "Chưa có món nào được ghi nhận tình trạng ban đầu.";
      }
    }

    input.addEventListener("input", render);
    render();
  }

  function wireConditionLookupDetail() {
    if (page !== "TraCuuTinhTrang_2.html") return;
    var detail = document.getElementById("condition-detail");
    var empty = document.getElementById("condition-detail-empty");
    if (!detail || !empty) return;

    var orderId = params.get("order");
    var itemId = params.get("item");
    var order = orderId && findOrder(orderId);
    var item = order && order.items.find(function (entry) {
      return entry.id === itemId;
    });
    if (!order || !item || !item.condition) {
      empty.textContent = "Không tìm thấy tình trạng đã ghi nhận cho món này.";
      var listLink = createElement("a", "empty-state__link", "Quay lại danh sách");
      listLink.href = "TraCuuTinhTrang_1.html";
      empty.appendChild(document.createElement("br"));
      empty.appendChild(listLink);
      return;
    }

    var condition = item.condition;
    var customer = customerById(order.customerId);
    detail.hidden = false;
    empty.hidden = true;
    function setValue(name, value) {
      var element = detail.querySelector('[data-condition="' + name + '"]');
      if (element) element.textContent = textOrUnavailable(value);
    }
    function setVisible(name, visible) {
      var element = detail.querySelector('[data-condition-row="' + name + '"]');
      if (element) element.hidden = !visible;
    }

    setValue("order-code", order.id);
    setValue("order-status", order.status);
    setValue("customer", customer ? customer.name + " · " + customer.id : null);
    setValue("phone", customer && customer.phone);
    setValue("dates", core.formatDate(order.date) + " → " + core.formatDate(order.dueDate));
    setValue("item-title", item.id + " · " + (item.type || "Món đồ"));
    setValue("item-color", item.color);
    setValue("condition-status", condition.status);
    setValue("abnormal-type", condition.abnormalType);
    setValue("description", condition.description);
    setValue("position", condition.position);
    setValue("risk", typeof condition.risk === "boolean"
      ? (condition.risk ? "Có" : "Không")
      : null);
    setValue("risk-description", condition.riskDescription);
    setValue("note", condition.note);
    setVisible("abnormal-type", condition.status === "Bất thường");
    setVisible("description", condition.status === "Bất thường");
    setVisible("position", condition.status === "Bất thường");
    setVisible("note", Boolean(condition.note));

    var riskDescription = detail.querySelector('[data-condition="risk-description"]');
    if (riskDescription) riskDescription.hidden = !condition.risk;

    var photos = detail.querySelector('[data-condition="photos"]');
    if (photos) {
      photos.replaceChildren();
      var conditionPhotos = Array.isArray(condition.photos) ? condition.photos : [];
      if (conditionPhotos.length === 0) {
        photos.appendChild(createElement("p", "empty-state", "Chưa có ảnh minh chứng."));
      } else {
        conditionPhotos.forEach(function (photo, index) {
          if (!photo || !photo.dataUrl) return;
          var image = createElement("img", "evidence-image");
          image.src = photo.dataUrl;
          image.alt = "Ảnh minh chứng món " + item.id + " · " + (index + 1);
          image.loading = "lazy";
          photos.appendChild(image);
        });
        if (!photos.children.length) {
          photos.appendChild(createElement("p", "empty-state", "Ảnh minh chứng không có dữ liệu để hiển thị."));
        }
      }
    }

    setValue("recorded-by", condition.createdBy);
    setValue("created-at", formatDateTime(condition.createdAt));
    setValue("updated-at", formatDateTime(condition.updatedAt));
    setValue("confirmation-order", order.confirmationSentAt
      ? "Yêu cầu theo đơn " + order.id
      : "Chưa có thông tin yêu cầu xác nhận.");
    setValue("confirmation-status", order.confirmationSentAt ? order.status : "Chưa có thông tin xác nhận");
    setValue("confirmation-sent", order.confirmationSentAt
      ? formatDateTime(order.confirmationSentAt)
      : null);
    setValue("confirmation-expires", order.confirmationExpiresAt
      ? formatDateTime(order.confirmationExpiresAt)
      : null);
    var confirmationBadge = detail.querySelector('[data-condition="confirmation-badge"]');
    if (confirmationBadge) {
      confirmationBadge.classList.remove("status-badge--amber", "status-badge--slate");
      confirmationBadge.classList.add(
        order.confirmationSentAt && order.status === "Chờ khách xác nhận"
          ? "status-badge--amber"
          : "status-badge--slate"
      );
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
    getOrders: function () {
      return state ? state.orders.slice() : [];
    },
    getCustomer: customerById,
    getCurrentUser: session,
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
    addComplaint: function (complaint) {
      var order = complaint && findOrder(complaint.orderId);
      if (
        !state ||
        !complaint ||
        !order ||
        !Array.isArray(order.items) ||
        !Array.isArray(complaint.items) ||
        !complaint.items.length ||
        complaint.items.some(function (reportedItem) {
          return !order.items.some(function (item) {
            return item.id === reportedItem.id;
          });
        })
      ) {
        notify("Không thể lưu khiếu nại vì thiếu đơn hàng hoặc món bị phản ánh.");
        return false;
      }
      var next = Object.assign({}, state);
      next.complaints = state.complaints.slice();
      next.complaints.unshift(Object.assign({}, complaint, {
        id: nextId("KN-DEMO", state.complaints.map(function (item) {
          return item.id;
        })),
      }));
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
      var previousItem = order.items.find(function (item) {
        return item.id === condition.itemId;
      });
      var conditionToSave = Object.assign({}, condition);
      if (previousItem && previousItem.condition) {
        conditionToSave.createdAt = previousItem.condition.createdAt;
        conditionToSave.createdBy = previousItem.condition.createdBy;
      } else {
        var currentUser = session();
        conditionToSave.createdAt = condition.updatedAt || new Date().toISOString();
        conditionToSave.createdBy = currentUser ? currentUser.name : "";
      }
      var next = Object.assign({}, state);
      next.orders = state.orders.map(function (current) {
        if (current.id !== order.id) return current;
        return Object.assign({}, current, {
          items: current.items.map(function (item) {
            return item.id === condition.itemId
              ? Object.assign({}, item, { condition: conditionToSave })
              : item;
          }),
        });
      });
      return saveData(next);
    },
  };

  window.LaundryAppModules.conditions = {
    wireConditionEntry: wireConditionEntry,
    wireConditionLookupList: wireConditionLookupList,
    wireConditionLookupDetail: wireConditionLookupDetail
  };
})();
