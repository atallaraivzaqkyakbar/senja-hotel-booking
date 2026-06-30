/* =========================================
   SENJA HOTEL — SCRIPT
========================================= */

// ===== DATA KAMAR =====
const rooms = [
  {
    id: 1,
    name: "Standard Cozy Room",
    type: "standard",
    price: 450000,
    img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=900&auto=format&fit=crop",
    desc: "Kamar nyaman untuk kamu yang traveling hemat tapi tetap mau tidur enak. Cocok buat solo traveler atau pasangan.",
    features: ["1 kasur queen size", "Kamar mandi pribadi", "WiFi gratis", "AC & TV layar datar", "Sarapan untuk 2 orang"]
  },
  {
    id: 2,
    name: "Standard Garden View",
    type: "standard",
    price: 480000,
    img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=900&auto=format&fit=crop",
    desc: "Kamar standard dengan pemandangan taman hijau, bikin pagi harimu jadi lebih segar.",
    features: ["1 kasur queen size", "Pemandangan taman", "WiFi gratis", "AC & TV layar datar", "Sarapan untuk 2 orang"]
  },
  {
    id: 3,
    name: "Deluxe Sunset Room",
    type: "deluxe",
    price: 750000,
    img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=900&auto=format&fit=crop",
    desc: "Kamar lebih luas dengan balkon pribadi, cocok buat nikmatin senja sambil ngopi santai.",
    features: ["1 kasur king size", "Balkon pribadi", "Pemandangan senja", "Mini bar", "Sarapan untuk 2 orang"]
  },
  {
    id: 4,
    name: "Deluxe Pool Access",
    type: "deluxe",
    price: 820000,
    img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=900&auto=format&fit=crop",
    desc: "Akses langsung ke kolam renang dari kamar, jadi kamu bisa berenang kapan saja kamu mau.",
    features: ["1 kasur king size", "Akses kolam renang langsung", "Shower & bathtub", "Mini bar", "Sarapan untuk 2 orang"]
  },
  {
    id: 5,
    name: "Suite Panorama",
    type: "suite",
    price: 1250000,
    img: "https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=900&auto=format&fit=crop",
    desc: "Suite mewah dengan ruang tamu terpisah dan pemandangan kota dari ketinggian. Buat kamu yang mau healing maksimal.",
    features: ["1 kasur king size", "Ruang tamu terpisah", "Pemandangan kota", "Bathtub & shower terpisah", "Sarapan untuk 4 orang"]
  },
  {
    id: 6,
    name: "Suite Honeymoon",
    type: "suite",
    price: 1450000,
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=900&auto=format&fit=crop",
    desc: "Suite romantis lengkap dengan dekorasi spesial, cocok buat kamu yang lagi bulan madu.",
    features: ["1 kasur king size", "Dekorasi romantis", "Jacuzzi pribadi", "Late check-out gratis", "Sarapan candle light"]
  }
];

const formatRupiah = (num) => "Rp" + num.toLocaleString("id-ID");

// ===== LOADING SCREEN =====
window.addEventListener("load", () => {
  const loading = document.getElementById("loadingScreen");
  setTimeout(() => loading.classList.add("hidden"), 1200);
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
  toggleBackToTop();
});

// ===== MOBILE MENU =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ===== DARK / LIGHT MODE =====
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("senja-theme") || "light";
if (savedTheme === "dark") document.documentElement.setAttribute("data-theme", "dark");

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  if (isDark) {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("senja-theme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("senja-theme", "dark");
  }
});

// ===== RENDER ROOM CARDS =====
const roomGrid = document.getElementById("roomGrid");
const roomEmpty = document.getElementById("roomEmpty");

function renderRooms(list) {
  roomGrid.innerHTML = "";
  if (list.length === 0) {
    roomEmpty.hidden = false;
    return;
  }
  roomEmpty.hidden = true;

  list.forEach(room => {
    const card = document.createElement("div");
    card.className = "room-card reveal visible";
    card.innerHTML = `
      <div class="room-img">
        <img src="${room.img}" alt="${room.name}" loading="lazy">
        <span class="room-tag">${room.type}</span>
      </div>
      <div class="room-body">
        <h3>${room.name}</h3>
        <p>${room.desc}</p>
        <div class="room-footer">
          <div class="room-price">${formatRupiah(room.price)}<br><small>/malam</small></div>
          <button class="room-detail-btn" data-id="${room.id}">Lihat Detail</button>
        </div>
      </div>
    `;
    roomGrid.appendChild(card);
  });

  // Pasang event listener untuk tombol "Lihat Detail"
  document.querySelectorAll(".room-detail-btn").forEach(btn => {
    btn.addEventListener("click", () => openRoomModal(Number(btn.dataset.id)));
  });
}

renderRooms(rooms);

// ===== PENCARIAN & FILTER KAMAR =====
const roomSearch = document.getElementById("roomSearch");
const filterBox = document.getElementById("filterBox");
let activeFilter = "all";

function applySearchAndFilter() {
  const keyword = roomSearch.value.trim().toLowerCase();
  const filtered = rooms.filter(room => {
    const matchType = activeFilter === "all" || room.type === activeFilter;
    const matchName = room.name.toLowerCase().includes(keyword);
    return matchType && matchName;
  });
  renderRooms(filtered);
}

roomSearch.addEventListener("input", applySearchAndFilter);

filterBox.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  filterBox.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  activeFilter = btn.dataset.filter;
  applySearchAndFilter();
});

// ===== MODAL DETAIL KAMAR =====
const roomModal = document.getElementById("roomModal");
const modalClose = document.getElementById("modalClose");
const modalImg = document.getElementById("modalImg");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalFeatures = document.getElementById("modalFeatures");
const modalPrice = document.getElementById("modalPrice");
const tipeKamarSelect = document.getElementById("tipeKamar");

function openRoomModal(id) {
  const room = rooms.find(r => r.id === id);
  if (!room) return;
  modalImg.src = room.img;
  modalImg.alt = room.name;
  modalTag.textContent = room.type;
  modalTitle.textContent = room.name;
  modalDesc.textContent = room.desc;
  modalFeatures.innerHTML = room.features.map(f => `<li>${f}</li>`).join("");
  modalPrice.textContent = `${formatRupiah(room.price)} / malam`;
  roomModal.classList.add("active");
  document.body.style.overflow = "hidden";

  // Simpan tipe kamar agar bisa otomatis dipilih saat klik "Booking Sekarang"
  roomModal.dataset.selectedType = room.type;
}

function closeRoomModal() {
  roomModal.classList.remove("active");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeRoomModal);
roomModal.addEventListener("click", (e) => {
  if (e.target === roomModal) closeRoomModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeRoomModal();
});
document.getElementById("modalBookBtn").addEventListener("click", () => {
  tipeKamarSelect.value = roomModal.dataset.selectedType || "";
  hitungEstimasi();
  closeRoomModal();
});

// ===== FAQ ACCORDION =====
document.querySelectorAll(".faq-item").forEach(item => {
  const question = item.querySelector(".faq-question");
  question.addEventListener("click", () => {
    const isActive = item.classList.contains("active");
    document.querySelectorAll(".faq-item").forEach(i => i.classList.remove("active"));
    if (!isActive) item.classList.add("active");
  });
});

// ===== DATE PICKER: BATASI TANGGAL & HITUNG OTOMATIS =====
const checkInInput = document.getElementById("checkIn");
const checkOutInput = document.getElementById("checkOut");
const bookingSummary = document.getElementById("bookingSummary");
const sumMalam = document.getElementById("sumMalam");
const sumHarga = document.getElementById("sumHarga");
const sumTotal = document.getElementById("sumTotal");

// Set minimal tanggal check-in adalah hari ini
const today = new Date().toISOString().split("T")[0];
checkInInput.min = today;
checkOutInput.min = today;

checkInInput.addEventListener("change", () => {
  // Check-out minimal sehari setelah check-in
  const checkInDate = new Date(checkInInput.value);
  checkInDate.setDate(checkInDate.getDate() + 1);
  checkOutInput.min = checkInDate.toISOString().split("T")[0];
  hitungEstimasi();
});

checkOutInput.addEventListener("change", hitungEstimasi);
tipeKamarSelect.addEventListener("change", hitungEstimasi);

function hitungEstimasi() {
  const checkIn = checkInInput.value;
  const checkOut = checkOutInput.value;
  const tipe = tipeKamarSelect.value;

  if (!checkIn || !checkOut || !tipe) {
    bookingSummary.hidden = true;
    return;
  }

  const malam = Math.round((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));

  if (malam <= 0) {
    bookingSummary.hidden = true;
    return;
  }

  const hargaPerMalam = { standard: 450000, deluxe: 750000, suite: 1250000 }[tipe] || 0;
  const total = malam * hargaPerMalam;

  sumMalam.textContent = `${malam} malam`;
  sumHarga.textContent = formatRupiah(hargaPerMalam);
  sumTotal.textContent = formatRupiah(total);
  bookingSummary.hidden = false;
}

// ===== VALIDASI FORM BOOKING =====
const bookingForm = document.getElementById("bookingForm");
const formSuccess = document.getElementById("formSuccess");

function setError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const errEl = document.getElementById(errorId);
  input.closest(".form-group").classList.toggle("error", !!message);
  errEl.textContent = message || "";
}

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;

  const nama = document.getElementById("namaTamu").value.trim();
  const email = document.getElementById("emailTamu").value.trim();
  const telepon = document.getElementById("teleponTamu").value.trim();
  const tipe = tipeKamarSelect.value;
  const checkIn = checkInInput.value;
  const checkOut = checkOutInput.value;

  if (nama.length < 3) {
    setError("namaTamu", "err-nama", "Nama minimal 3 karakter ya");
    valid = false;
  } else setError("namaTamu", "err-nama", "");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    setError("emailTamu", "err-email", "Format email-nya kayaknya belum pas");
    valid = false;
  } else setError("emailTamu", "err-email", "");

  const teleponRegex = /^[0-9+\s-]{9,15}$/;
  if (!teleponRegex.test(telepon)) {
    setError("teleponTamu", "err-telepon", "Nomor telepon belum valid nih");
    valid = false;
  } else setError("teleponTamu", "err-telepon", "");

  if (!tipe) {
    setError("tipeKamar", "err-tipe", "Yuk pilih tipe kamarnya dulu");
    valid = false;
  } else setError("tipeKamar", "err-tipe", "");

  if (!checkIn) {
    setError("checkIn", "err-checkin", "Tanggal check-in belum diisi");
    valid = false;
  } else setError("checkIn", "err-checkin", "");

  if (!checkOut) {
    setError("checkOut", "err-checkout", "Tanggal check-out belum diisi");
    valid = false;
  } else if (checkIn && new Date(checkOut) <= new Date(checkIn)) {
    setError("checkOut", "err-checkout", "Check-out harus setelah check-in dong");
    valid = false;
  } else {
    setError("checkOut", "err-checkout", "");
  }

  if (!valid) {
    formSuccess.hidden = true;
    return;
  }

  // Sukses
  formSuccess.hidden = false;
  bookingForm.reset();
  bookingSummary.hidden = true;
  setTimeout(() => formSuccess.hidden = true, 5000);
});

// ===== BACK TO TOP =====
const backToTop = document.getElementById("backToTop");
function toggleBackToTop() {
  backToTop.classList.toggle("show", window.scrollY > 500);
}
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== SCROLL REVEAL ANIMATION =====
const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(el => observer.observe(el));
