const nameInput = document.querySelector('#event-name');
const dateInput = document.querySelector('#event-date');
const locationInput = document.querySelector('#event-location');
const messageInput = document.querySelector('#event-message');
const previewTitle = document.querySelector('#preview-title');
const previewDate = document.querySelector('#preview-date');
const previewLocation = document.querySelector('#preview-location');
const previewMessage = document.querySelector('#preview-message');

function updatePreview() {
  // Nama Acara
  if (nameInput.value !== "") {
    previewTitle.textContent = nameInput.value;
  } else {
    previewTitle.textContent = "[Nama Acara]";
  }

  // Tanggal Acara
  if (dateInput.value !== " ") {
    previewDate.textContent = "Tanggal: " + dateInput.value;
  } else {
    previewDate.textContent = "[Tanggal]";
  }

  // Lokasi Acara
  if (locationInput.value !== " ") {
    previewLocation.textContent = "Lokasi: " + locationInput.value;
  } else {
    previewLocation.textContent = "[Lokasi]";
  }

  // Pesan Tambahan
  if (messageInput.value !== "") {
    previewMessage.textContent = messageInput.value;
  } else {
    previewMessage.textContent = "[Pesan akan muncul di sini]";
  }
}

nameInput.addEventListener('input', updatePreview);
dateInput.addEventListener('input', updatePreview);
locationInput.addEventListener('input', updatePreview);
messageInput.addEventListener('input', updatePreview);
updatePreview();