(function () {
  "use strict";
  var core = window.LaundryAppCore;
  var state = core.state;
  var page = core.page;
  var params = core.params;
  var notify = core.notify;
  var saveData = core.saveData;
  var setText = core.setText;
  var formatDate = core.formatDate;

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
      if (values.length >= 5) {
        values[0].textContent = verifyComplaint.orderId;
        values[1].textContent = verifyComplaint.customer;
        values[2].textContent = (verifyComplaint.items || []).map(function (item) {
          return item.id + " · " + item.type + " · " + item.color;
        }).join(", ") || "Chưa ghi nhận";
        values[3].textContent = verifyComplaint.type;
        values[4].textContent = formatDate(verifyComplaint.date);
        if (values[5]) {
          values[5].textContent = verifyComplaint.createdBy || "Chưa ghi nhận";
        }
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

  window.LaundryAppModules.complaints = {
    renderComplaints: renderComplaints,
    renderComplaintDetail: renderComplaintDetail
  };
})();
