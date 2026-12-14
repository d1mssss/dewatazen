// toggle class active
const navbarNav = document.querySelector(".navbar-nav");
// ketika hamburger menu di select
document.querySelector("#hamburger-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

// klik diluar sidebar untuk hilang navabr
const hamburger = document.querySelector("#hamburger-menu");

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});

// tawaran spesial 

const fasilitas = [];
const container = document.querySelector('.checkbox-container');
fasilitas.forEach(facility => {
    container.innerHTML += `
        <div>
            <input type="checkbox" id="${facility.toLowerCase()}" name="${facility.toLowerCase()}">
            <label for="${facility.toLowerCase()}">${facility}</label>
        </div>`;
});

const currentLocation = window.location.href;
document.querySelectorAll('.navbar-nav a').forEach(link => {
    if (link.href === currentLocation) {
        link.classList.add('active');
    }
});


// Ambil semua elemen radio button
const radioButtons = document.querySelectorAll('input[type="radio"]');

// Tambahkan event listener untuk menangani klik dua kali
radioButtons.forEach((radio) => {
  let lastClickTime = 0; // Waktu klik terakhir

  radio.addEventListener('click', function (e) {
    const currentTime = new Date().getTime(); // Waktu klik saat ini

    // Jika waktu klik kurang dari 500ms sejak klik terakhir, reset radio
    if (currentTime - lastClickTime < 500) {
      e.preventDefault(); // Mencegah perubahan status radio
      this.checked = false; // Reset status checked
    }

    lastClickTime = currentTime; // Perbarui waktu klik terakhir
  });
});

window.onload = function() {
  // Menangkap data dari query string di URL
  const params = new URLSearchParams(window.location.search);
  const name = params.get('name');
  const location = params.get('location');
  const price = params.get('price');
  const status = params.get('status') || 'Terkirim';
  
  // Menampilkan data pada elemen HTML
  document.getElementById('hotel-name').textContent = name || 'Nama Tidak Ditemukan';
  document.getElementById('hotel-location').textContent = location || 'Lokasi Tidak Ditemukan';
  document.getElementById('hotel-price').textContent = price || 'Harga Tidak Ditemukan';
};

const url2 = `tawaran-special-detail-pesan.html?id=${id}&name=${name}&location=${location}&price=${price}`;
window.location.href = url2;

const itemElement = button.closest('.item');
const id = itemElement.getAttribute('data-id');
const name = encodeURIComponent(itemElement.getAttribute('data-name'));
const location = encodeURIComponent(itemElement.getAttribute('data-location'));
const price = itemElement.getAttribute('data-price');

console.log(name, location, price);  // Untuk melihat apakah data terambil dengan benar


window.onload = function() {
  // Menangkap data dari query string di URL
  const params = new URLSearchParams(window.location.search);
  const name = params.get('name');
  const location = params.get('location');
  const price = params.get('price');
  const description = params.get('description'); // Misalnya menambahkan deskripsi

  // Menampilkan data pada elemen HTML
  if (name) {
    document.getElementById('hotel-name').textContent = "Nama Hotel: " + name;
  }
  if (location) {
    document.getElementById('hotel-location').textContent = "Lokasi: " + location;
  }
  if (price) {
    document.getElementById('hotel-price').textContent = "Harga: " + price;
  }
  if (description) {
    document.getElementById('hotel-description').textContent = "Keterangan: " + description;
  }
};



// Fungsi untuk membaca parameter dari URL





