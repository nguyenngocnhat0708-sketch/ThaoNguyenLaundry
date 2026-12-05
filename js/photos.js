// Chụp / chọn ảnh minh chứng
(function () {
  var MAX_PHOTOS = 3;
  var MAX_SIZE = 300 * 1024;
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

  var photos = [];
  var pendingReads = 0;
  var readers = [];
  var generation = 0;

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
      item.appendChild(img);
      if (!photo.existing) {
        remove.addEventListener('click', function () {
          if (photo.url.indexOf('blob:') === 0) URL.revokeObjectURL(photo.url);
          photos.splice(index, 1);
          showMessage('');
          render();
        });
        item.appendChild(remove);
      }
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
      if (photos.length + pendingReads >= MAX_PHOTOS) {
        problem = 'Chỉ được thêm tối đa ' + MAX_PHOTOS + ' ảnh/món.';
      } else if (TYPES.indexOf(file.type) === -1) {
        problem = 'Chỉ chấp nhận ảnh JPG hoặc PNG.';
      } else if (file.size > MAX_SIZE) {
        problem = 'Mỗi ảnh tối đa 300 KB để lưu cục bộ.';
      } else {
        pendingReads += 1;
        var reader = new FileReader();
        var currentGeneration = generation;
        readers.push(reader);
        reader.addEventListener('load', function () {
          if (currentGeneration !== generation) return;
          readers = readers.filter(function (activeReader) {
            return activeReader !== reader;
          });
          photos.push({
            file: file,
            url: URL.createObjectURL(file),
            dataUrl: reader.result,
            size: file.size
          });
          pendingReads -= 1;
          render();
        });
        reader.addEventListener('error', function () {
          if (currentGeneration !== generation) return;
          readers = readers.filter(function (activeReader) {
            return activeReader !== reader;
          });
          pendingReads -= 1;
          problem = 'Không thể đọc ảnh đã chọn. Vui lòng chọn lại.';
          showMessage(problem);
        });
        reader.readAsDataURL(file);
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
      generation += 1;
      readers.forEach(function (reader) { reader.abort(); });
      readers = [];
      photos.forEach(function (photo) {
        if (photo.url.indexOf('blob:') === 0) URL.revokeObjectURL(photo.url);
      });
      photos = [];
      pendingReads = 0;
      showMessage('');
      render();
    });
  }

  window.LaundryPhotos = {
    getData: function () {
      if (pendingReads) return null;
      return photos.map(function (photo) {
        return { dataUrl: photo.dataUrl, size: photo.size };
      });
    },
    loadData: function (storedPhotos) {
    photos = storedPhotos.slice(0, MAX_PHOTOS).map(function (photo) {
      return {
        url: photo.dataUrl,
        dataUrl: photo.dataUrl,
        size: photo.size,
        existing: true
      };
    });
    render();
    }
  };

  render();
})();
