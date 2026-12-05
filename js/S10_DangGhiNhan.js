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
    var number = String(list.children.length + 1);
    while (number.length < 4) number = "0" + number;

    var li = document.createElement("li");
    li.innerHTML =
      '<a class="item" href="S09_GhiNhanTinhTrang.html" data-price="' +
      price +
      '">' +
      '<span class="item__icon">' +
      SHIRT_ICON +
      "</span>" +
      '<span class="item__body">' +
      '<span class="item__code">SP-' +
      number +
      "</span>" +
      '<span class="item__sub">' +
      escapeHtml(type + " · " + color + " · " + serviceName) +
      "</span>" +
      '<span class="tag tag--idle">Chưa ghi nhận</span>' +
      "</span>" +
      '<span class="item__price">' +
      formatPrice(service.value) +
      "</span>" +
      "</a>";
    list.appendChild(li);
    refreshSummary();
    dialog.close();
  });

  refreshSummary();
})();
