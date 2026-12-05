// Chụp / chọn ảnh minh chứng
(function () {
  var MAX_PHOTOS = 5;
  var MAX_SIZE = 5 * 1024 * 1024; // 5 MB
  var TYPES = ['image/jpeg', 'image/png'];

  var form = document.getElementById('condition-form');
  var btnCamera = document.getElementById('btn-camera');
  var btnGallery = document.getElementById('btn-gallery');
  var inputCamera = document.getElementById('photo-camera');
  var inputGallery = document.getElementById('photo-gallery');
  var list = document.getElementById('photo-list');
  var count = document.getElementById('photo-count');
  var msg = document.getElementById('photo-msg');
  var required = document.getElementById('photo-required'); // chỉ có ở màn Bất thường
  if (!btnCamera || !btnGallery || !list) return;

  var photos = []; // { file, url }

  function showMessage(text) {
    msg.textContent = text;
    msg.hidden = !text;
  }

  function render() {
    list.innerHTML = '';
    photos.forEach(function (photo, index) {
      var item = document.createElement('li');
      item.className = 'photos__item';

      var img = document.createElement('img');
      img.src = photo.url;
      img.alt = 'Ảnh minh chứng ' + (index + 1);

      var remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'photos__remove';
      remove.setAttribute('aria-label', 'Xóa ảnh ' + (index + 1));
      remove.textContent = '×';
      remove.addEventListener('click', function () {
        URL.revokeObjectURL(photo.url);
        photos.splice(index, 1);
        showMessage('');
        render();
      });

      item.appendChild(img);
      item.appendChild(remove);
      list.appendChild(item);
    });

    count.textContent = photos.length;
    var full = photos.length >= MAX_PHOTOS;
    btnCamera.disabled = full;
    btnGallery.disabled = full;
    if (required) required.hidden = photos.length > 0;
  }

  function addFiles(files) {
    var problem = '';
    Array.prototype.forEach.call(files, function (file) {
      if (photos.length >= MAX_PHOTOS) {
        problem = 'Chỉ được thêm tối đa ' + MAX_PHOTOS + ' ảnh/món.';
      } else if (TYPES.indexOf(file.type) === -1) {
        problem = 'Chỉ chấp nhận ảnh JPG hoặc PNG.';
      } else if (file.size > MAX_SIZE) {
        problem = 'Mỗi ảnh tối đa 5 MB.';
      } else {
        photos.push({ file: file, url: URL.createObjectURL(file) });
      }
    });
    showMessage(problem);
    render();
  }

  btnCamera.addEventListener('click', function () { inputCamera.click(); });
  btnGallery.addEventListener('click', function () { inputGallery.click(); });

  [inputCamera, inputGallery].forEach(function (input) {
    input.addEventListener('change', function () {
      addFiles(input.files);
      input.value = ''; // cho phép chọn lại cùng một ảnh
    });
  });

  // Nút "Hủy thay đổi" -> form.reset() -> xóa luôn ảnh đã thêm
  if (form) {
    form.addEventListener('reset', function () {
      photos.forEach(function (photo) { URL.revokeObjectURL(photo.url); });
      photos = [];
      showMessage('');
      render();
    });
  }

  render();
})();
