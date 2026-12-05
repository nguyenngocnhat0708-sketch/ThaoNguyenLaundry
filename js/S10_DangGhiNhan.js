// Màn Chi tiết đơn hàng: popup "Thêm quần áo"
(function () {
  var dialog = document.getElementById("add-dialog");
  var form = document.getElementById("add-form");
  var list = document.getElementById("item-list");
  var countEl = document.getElementById("item-count");
  var totalEl = document.getElementById("order-total");
  var priceEl = document.getElementById("add-price");
  var service = document.getElementById("add-service");
  if (!dialog || !form || !list) return;

  var SHIRT_ICON =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>';

  function formatNumber(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function formatMoney(n) {
    return formatNumber(n) + " đ";
  }

  // "12000/kg" -> "12.000 đ/kg"; "20000-150000/con" -> "20.000 - 150.000 đ/con"
  function formatPrice(raw) {
    var nums = raw.match(/\d+/g);
    if (!nums) return "Báo giá khi nhận";
    var slash = raw.indexOf("/");
    var unit = slash > -1 ? raw.slice(slash) : "";
    return nums.map(formatNumber).join(" - ") + " đ" + unit;
  }

  // Giá để tính tổng tiền: lấy số đầu tiên (khoảng giá thì lấy giá thấp nhất)
  function basePrice(raw) {
    var m = raw.match(/\d+/);
    return m ? Number(m[0]) : 0;
  }

  function refreshSummary() {
    var items = list.querySelectorAll(".item");
    var total = 0;
    items.forEach(function (item) {
      total += Number(item.dataset.price) || 0;
    });
    countEl.textContent = items.length;
    totalEl.textContent = formatMoney(total);
  }

  function updatePrice() {
    priceEl.textContent = formatPrice(service.value);
  }

  function openDialog() {
    form.reset();
    updatePrice();
    dialog.showModal();
  }

  document.getElementById("open-add").addEventListener("click", openDialog);
  document.getElementById("add-close").addEventListener("click", function () {
    dialog.close();
  });
  document.getElementById("add-cancel").addEventListener("click", function () {
    dialog.close();
  });
  service.addEventListener("change", updatePrice);

  // Bấm vào vùng tối bên ngoài thì đóng popup
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });

  // Thêm món mới vào danh sách
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var price = basePrice(service.value);
    var type = form.elements.type.value.trim();
    var color = form.elements.color.value.trim();
    var serviceName = service.options[service.selectedIndex].text;
    if (!price) {
      if (window.LaundryDemo) {
        window.LaundryDemo.notify("Dịch vụ chưa có đơn giá. Vui lòng chọn dịch vụ khác.");
      }
      return;
    }
    var garment = {
      id: window.LaundryDemo
        ? window.LaundryDemo.nextGarmentId()
        : "SP-" + String(list.children.length + 1).padStart(4, "0"),
      type: type,
      color: color,
      service: serviceName,
      price: price,
      note: form.elements.note.value.trim(),
      condition: null,
    };
    if (
      window.LaundryDemo &&
      !window.LaundryDemo.addGarment(garment)
    ) {
      return;
    }

    var orderId = new URLSearchParams(window.location.search).get("order") || "DH-2611-0042";
    var li = document.createElement("li");
    var anchor = document.createElement("a");
    anchor.className = "item";
    anchor.href = "S09_GhiNhanTinhTrang.html?order=" +
      encodeURIComponent(orderId) + "&item=" + encodeURIComponent(garment.id);
    anchor.dataset.price = String(price);
    var icon = document.createElement("span");
    icon.className = "item__icon";
    icon.innerHTML = SHIRT_ICON;
    var body = document.createElement("span");
    body.className = "item__body";
    var code = document.createElement("span");
    code.className = "item__code";
    code.textContent = garment.id;
    var description = document.createElement("span");
    description.className = "item__sub";
    description.textContent = type + " · " + color + " · " + serviceName;
    var tag = document.createElement("span");
    tag.className = "tag tag--idle";
    tag.textContent = "Chưa ghi nhận";
    var itemPrice = document.createElement("span");
    itemPrice.className = "item__price";
    itemPrice.textContent = formatPrice(service.value);
    body.appendChild(code);
    body.appendChild(description);
    body.appendChild(tag);
    anchor.appendChild(icon);
    anchor.appendChild(body);
    anchor.appendChild(itemPrice);
    li.appendChild(anchor);
    list.appendChild(li);
    refreshSummary();
    dialog.close();
  });

  refreshSummary();
})();
