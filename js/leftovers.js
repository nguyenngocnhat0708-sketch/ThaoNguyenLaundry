(function () {
  "use strict";
  var core = window.LaundryAppCore;
  var state = core.state;
  var page = core.page;
  var notify = core.notify;
  var navigate = core.navigate;
  var createPhotoPicker = core.createPhotoPicker;
  var withinPhotoLimit = core.withinPhotoLimit;
  var nextId = core.nextId;
  var saveData = core.saveData;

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

  window.LaundryAppModules.leftovers = {
    wireLeftovers: wireLeftovers
  };
})();
