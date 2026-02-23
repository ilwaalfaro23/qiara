// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Menu Tabs
const tabBtns = document.querySelectorAll('.tab-btn');
const menuContents = document.querySelectorAll('.menu-grid');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        tabBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Hide all menu contents
        menuContents.forEach(content => {
            content.style.display = 'none';
        });
        
        // Show selected menu content
        const tabName = btn.getAttribute('data-tab');
        document.getElementById(tabName).style.display = 'grid';
    });
});

// Form Submission
const reservationForm = document.getElementById('reservationForm');

if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const guests = document.getElementById('guests').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if (!name || !phone || !date || !time || !guests) {
            alert('Mohon lengkapi semua field yang wajib diisi');
            return;
        }
        
        // Show success message
        alert(`Terima kasih ${name}!\nReservasi Anda telah berhasil dikirim.\n\nDetail Reservasi:\nTanggal: ${date}\nWaktu: ${time}\nJumlah Tamu: ${guests}\n\nTim Qiara Cafe akan menghubungi Anda untuk konfirmasi.`);
        
        // Reset form
        reservationForm.reset();
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Initialize menu content
document.addEventListener('DOMContentLoaded', () => {
    // Set today's date as minimum for reservation
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').setAttribute('min', today);
    
    // Add fade-in animations on scroll
    const observerOptions = {
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
});

// Add Minuman and Dessert menu content
const minumanMenu = `
    <div class="menu-item">
        <div class="menu-img">
            <img src="images/menu.jpg" alt="Kopi Hitam">
        </div>
        <div class="menu-info">
            <h3>Kopi Hitam</h3>
            <p>Kopi pilihan dengan cita rasa khas</p>
            <span class="price">Rp 15.000</span>
        </div>
    </div>
    <div class="menu-item">
        <div class="menu-img">
            <img src="images/menu.jpg" alt="Jus Alpukat">
        </div>
        <div class="menu-info">
            <h3>Jus Alpukat</h3>
            <p>Jus alpukat segar dengan tambahan susu</p>
            <span class="price">Rp 18.000</span>
        </div>
    </div>
    <div class="menu-item">
        <div class="menu-img">
            <img src="images/menu.jpg" alt="Es Teh Manis">
        </div>
        <div class="menu-info">
            <h3>Es Teh Manis</h3>
            <p>Teh pilihan dengan gula pasir</p>
            <span class="price">Rp 8.000</span>
        </div>
    </div>
    <div class="menu-item">
        <div class="menu-img">
            <img src="images/menu.jpg" alt="Jus Jeruk">
        </div>
        <div class="menu-info">
            <h3>Jus Jeruk</h3>
            <p>Jus jeruk segar tanpa pengawet</p>
            <span class="price">Rp 12.000</span>
        </div>
    </div>
`;

const dessertMenu = `
    <div class="menu-item">
        <div class="menu-img">
            <img src="images/menu.jpg" alt="Puding">
        </div>
        <div class="menu-info">
            <h3>Puding Coklat</h3>
            <p>Puding lembut dengan saus coklat</p>
            <span class="price">Rp 12.000</span>
        </div>
    </div>
    <div class="menu-item">
        <div class="menu-img">
            <img src="images/menu.jpg" alt="Es Krim">
        </div>
        <div class="menu-info">
            <h3>Es Krim Vanila</h3>
            <p>Es krim premium dengan topping</p>
            <span class="price">Rp 15.000</span>
        </div>
    </div>
    <div class="menu-item">
        <div class="menu-img">
            <img src="images/menu.jpg" alt="Brownies">
        </div>
        <div class="menu-info">
            <h3>Brownies Kukus</h3>
            <p>Brownies lembut dengan keju</p>
            <span class="price">Rp 10.000</span>
        </div>
    </div>
    <div class="menu-item">
        <div class="menu-img">
            <img src="images/menu.jpg" alt="Kue Lapis">
        </div>
        <div class="menu-info">
            <h3>Kue Lapis</h3>
            <p>Kue tradisional dengan cita rasa manis</p>
            <span class="price">Rp 8.000</span>
        </div>
    </div>
`;

// Add menu content dynamically
document.addEventListener('DOMContentLoaded', () => {
    const makananContent = document.getElementById('makanan');
    const minumanContent = document.createElement('div');
    minumanContent.id = 'minuman';
    minumanContent.className = 'menu-grid';
    minumanContent.style.display = 'none';
    minumanContent.innerHTML = minumanMenu;
    
    const dessertContent = document.createElement('div');
    dessertContent.id = 'dessert';
    dessertContent.className = 'menu-grid';
    dessertContent.style.display = 'none';
    dessertContent.innerHTML = dessertMenu;
    
    makananContent.parentNode.appendChild(minumanContent);
    makananContent.parentNode.appendChild(dessertContent);
});

// Update open status based on current time
function updateOpenStatus() {
    const now = new Date();
    const currentHour = now.getHours();
    const openHour = 6; // 06.00
    const closeHour = 23; // 23.00
    
    const openStatusElement = document.querySelector('.open-status');
    
    if (openStatusElement) {
        if (currentHour >= openHour && currentHour < closeHour) {
            openStatusElement.innerHTML = '<i class="fas fa-check-circle"></i> Buka Sekarang';
            openStatusElement.style.color = '#28a745';
        } else {
            openStatusElement.innerHTML = '<i class="fas fa-times-circle"></i> Tutup';
            openStatusElement.style.color = '#dc3545';
        }
    }
}

// Call on page load and every minute
document.addEventListener('DOMContentLoaded', () => {
    updateOpenStatus();
    setInterval(updateOpenStatus, 60000);
});