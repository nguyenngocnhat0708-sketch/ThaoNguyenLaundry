(function () {
  "use strict";

  var core = window.LaundryAppCore;
  if (!core) return;

  function normalizeText(value) {
    return String(value || "")
      .toLocaleLowerCase("vi")
      .replace(/\s+/g, " ")
      .trim();
  }

  function makeCustomerCard(customer) {
    var item = document.createElement("li");
    var button = document.createElement("button");
    button.type = "button";
    button.className = "customer-card";
    button.setAttribute("aria-label", "Xem thông tin khách hàng " + customer.name);

    var main = document.createElement("span");
    main.className = "customer-card__main";

    var name = document.createElement("strong");
    name.className = "customer-card__name";
    name.textContent = customer.name;

    var phone = document.createElement("span");
    phone.className = "customer-card__phone";
    phone.textContent = customer.phone;

    main.appendChild(name);
    main.appendChild(phone);

    var meta = document.createElement("span");
    meta.className = "customer-card__meta";

    var code = document.createElement("span");
    code.className = "customer-card__code";
    code.textContent = customer.id;

    var chevron = document.createElement("svg");
    chevron.className = "customer-card__chevron";
    chevron.setAttribute("width", "18");
    chevron.setAttribute("height", "18");
    chevron.setAttribute("viewBox", "0 0 24 24");
    chevron.setAttribute("aria-hidden", "true");
    chevron.innerHTML =
      '<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';

    meta.appendChild(code);
    meta.appendChild(chevron);
    button.appendChild(main);
    button.appendChild(meta);
    button.addEventListener("click", function () {
      core.notify("Chức năng đang phát triển.");
    });

    item.appendChild(button);
    return item;
  }

  function wireCustomers() {
    var pageCustomers = document.querySelector(".customer-list-screen");
    if (!pageCustomers) return;

    var search = document.getElementById("customer-search");
    var list = document.getElementById("customer-list");
    var empty = document.getElementById("customer-empty");
    var addButton = document.getElementById("add-customer");

    function render() {
      var query = normalizeText(search ? search.value : "");
      var customers = core.state ? core.state.customers.slice() : [];
      var compactQuery = query.replace(/\s/g, "");
      var matches = customers.filter(function (customer) {
        if (!query) return true;
        return [
          customer.id,
          customer.name,
          customer.phone,
          customer.phone.replace(/\s/g, ""),
        ].map(normalizeText).some(function (value) {
          return value.indexOf(query) !== -1 ||
            value.indexOf(compactQuery) !== -1;
        });
      });

      list.replaceChildren();
      matches.forEach(function (customer) {
        list.appendChild(makeCustomerCard(customer));
      });

      empty.hidden = matches.length !== 0;
      list.hidden = matches.length === 0;
    }

    if (search) search.addEventListener("input", render);
    if (addButton) {
      addButton.addEventListener("click", function () {
        core.notify("Chức năng đang phát triển.");
      });
    }

    render();
  }

  window.LaundryAppModules.customers = {
    wireCustomers: wireCustomers,
  };
})();
