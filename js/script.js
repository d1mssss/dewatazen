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
feather.replace();

            const filterButtons = document.querySelectorAll('.filter-btn');
            const items = document.querySelectorAll('.item');

            filterButtons.forEach(button => {
                button.addEventListener('click', () => {
                    const category = button.getAttribute('data-category');
                    items.forEach(item => {
                        if (category === 'semua' || item.classList.contains(category)) {
                            item.style.display = 'block';
                        } else {
                            item.style.display = 'none';
                        }
                    });
                });
            });

          
            // Fungsi redirect untuk mengarahkan ke halaman detail
            function redirectToPage(button) {
            const itemElement = button.closest('.item');
            if (itemElement) {
                const id = itemElement.getAttribute('data-id');
                const name = encodeURIComponent(itemElement.getAttribute('data-name'));
                const location = encodeURIComponent(itemElement.getAttribute('data-location'));
                const price = itemElement.getAttribute('data-price');
                const url = `tawaran-special-pesan.html?id=${id}&name=${name}&location=${location}&price=${price}`;
                window.location.href = url;
            } else {
                alert('Detail tidak ditemukan!');
            }
            }
            feather.replace();
      
        src="js/script.js"
        src="https://unpkg.com/aos@next/dist/aos.js"
        
            AOS.init();



            // Fungsi untuk membaca parameter dari URL
        function getQueryParams() {
        const params = new URLSearchParams(window.location.search);
        return {
            id: params.get('id'),
            name: params.get('name'),
            location: params.get('location'),
            price: params.get('price')
        };
        }
        const images = {
            1: 'img/tawaran-spesial/hotel1.jpg', 
            2: 'img/tawaran-spesial/hotel2.jpg'  
        };
    
    
        const params = getQueryParams();
    
        document.getElementById('hotel-image').src = images[params.id] || 'img/default.jpg';
        document.getElementById('hotel-name').textContent = params.name || 'Hotel Default';
        document.getElementById('hotel-location').textContent = params.location || 'Lokasi Tidak Diketahui';
        document.getElementById('hotel-price').textContent = params.price || 'Harga Tidak Diketahui';
        
        

        function showSelected() {
            const dropdown = document.getElementById("dropdown");
            alert("Anda memilih: " + dropdown.value);
        }

const fasilitas = ['Wi-Fi', 'Parkir', 'Kolam Renang', 'Sarapan', 'Restoran', 'Spa'];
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
// Ambil semua elemen radio button
const radioButtons = document.querySelectorAll('input[type="radio"]');

// Tambahkan event listener ke setiap radio button
radioButtons.forEach((radio) => {
  radio.addEventListener('click', function () {
    // Jika tombol sudah dalam kondisi "checked", maka hilangkan centang
    if (this.checked) {
      this.checked = false;
    }
  });
});





