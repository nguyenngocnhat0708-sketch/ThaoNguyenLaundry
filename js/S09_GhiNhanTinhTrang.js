// Màn S09: Ghi nhận tình trạng (Bình thường / Bất thường trong cùng một trang)
// Lưu -> S10, Hủy -> popup xác nhận
(function () {
  var form = document.getElementById("condition-form");
  var dialog = document.getElementById("discard-dialog");
  if (!form) return;

  var radioNormal = form.querySelector('input[name="status"][value="normal"]');
  var radioAbnormal = form.querySelector(
    'input[name="status"][value="abnormal"]'
  );
  var risk = form.querySelector('input[name="risk"]');
  var note = document.getElementById("note");

  var photoOptional = document.getElementById("photo-optional");
  var photoStar = document.getElementById("photo-star");
  var photoRequiredWrap = document.getElementById("photo-required-wrap");
  var photoRequired = document.getElementById("photo-required");
  var photoNormalHint = document.getElementById("photo-normal-hint");

  function go(href) {
    window.location.href = href;
  }
  function isAbnormal() {
    return radioAbnormal.checked;
  }

  // Cập nhật phần ảnh và ô ghi chú theo trạng thái đang chọn
  // (các ô Loại/Mô tả/Vị trí/Mô tả rủi ro do CSS tự ẩn hiện)
  function render() {
    var abnormal = isAbnormal();
    photoOptional.hidden = abnormal;
    photoStar.hidden = !abnormal;
    photoRequiredWrap.hidden = !abnormal;
    photoNormalHint.hidden = abnormal;
    note.classList.toggle("textarea--lg", abnormal);
  }

  // Mở từ S10 với ?status=abnormal -> vào thẳng trạng thái Bất thường
  if (
    new URLSearchParams(window.location.search).get("status") === "abnormal"
  ) {
    radioAbnormal.checked = true;
    risk.checked = true;
    note.value = "Đề nghị khách xem kỹ ảnh trước khi đồng ý.";
  } else {
    radioNormal.checked = true;
  }
  form.addEventListener("change", function (event) {
    if (event.target.name === "status") render();
  });
  render();

  // Lưu: Bất thường bắt buộc có ít nhất 1 ảnh, rồi chuyển sang S10
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var status = radioAbnormal.checked ? "Bất thường" : "Bình thường";
    var abnormalDescription = document.getElementById("abnormal-desc");
    var riskDescription = document.getElementById("risk-desc");
    var photos = window.LaundryPhotos ? window.LaundryPhotos.getData() : [];
    if (photos === null) {
      photoRequired.hidden = false;
      photoRequired.textContent = "Ảnh đang được xử lý. Vui lòng đợi rồi lưu lại.";
      return;
    }
    if (
      isAbnormal() &&
      (!document.getElementById("abnormal-type").value ||
        !abnormalDescription.value.trim() ||
        photos.length === 0)
    ) {
      photoRequired.hidden = false;
      photoRequired.textContent =
        "Món bất thường cần loại bất thường, mô tả chi tiết và ít nhất một ảnh.";
      photoRequired.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (risk.checked && !riskDescription.value.trim()) {
      riskDescription.focus();
      riskDescription.setCustomValidity("Vui lòng nhập mô tả rủi ro.");
      riskDescription.reportValidity();
      riskDescription.addEventListener("input", function clearRiskError() {
        riskDescription.setCustomValidity("");
        riskDescription.removeEventListener("input", clearRiskError);
      });
      return;
    }
    var orderId = new URLSearchParams(window.location.search).get("order");
    var itemId = new URLSearchParams(window.location.search).get("item");
    if (window.LaundryDemo && orderId && itemId) {
      var saved = window.LaundryDemo.saveCondition({
        orderId: orderId,
        itemId: itemId,
        status: status,
        abnormalType: isAbnormal()
          ? document.getElementById("abnormal-type").value
          : "",
        description: isAbnormal() ? abnormalDescription.value.trim() : "",
        position: document.getElementById("abnormal-pos").value.trim(),
        risk: risk.checked,
        riskDescription: risk.checked ? riskDescription.value.trim() : "",
        note: note.value.trim(),
        photos: photos,
        updatedAt: new Date().toISOString(),
      });
      if (!saved) return;
      go(
        form.dataset.saveHref +
          "?order=" +
          encodeURIComponent(orderId)
      );
      return;
    }
    go(form.dataset.saveHref);
  });

  // Popup "Hủy thay đổi?"
  if (!dialog) return;
  document
    .getElementById("open-discard")
    .addEventListener("click", function () {
      dialog.showModal();
    });
  document
    .getElementById("discard-continue")
    .addEventListener("click", function () {
      dialog.close();
    });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });
})();
