(function () {
  "use strict";
  var scriptUrl = document.currentScript.src;
  var files = [
    "common.js",
    "auth.js",
    "orders.js",
    "complaints.js",
    "leftovers.js",
    "conditions.js",
    "customers.js",
  ];
  files.forEach(function (file) {
    document.write(
      '<script src="' + new URL(file, scriptUrl).href + "?v=20261207" + '"><\/script>'
    );
  });
  document.write('<script>window.LaundryApp.start();<\/script>');
})();
