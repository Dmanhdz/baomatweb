// === DỮ LIỆU CƠ SỞ Y TẾ ===
const medicalLocations = [
  {
    id: 1,
    name: "Bệnh viện Bạch Mai",
    type: "benhvien",
    typeLabel: "Bệnh viện",
    address: "78 Giải Phóng, Đống Đa",
    hotline: "024 3869 3731",
    coords: [21.002, 105.8406],
    size: 1900,
    rating: 4.8,
    activity: 5,
    openingHours: "24/7",
    website: "https://bachmai.gov.vn",
    email: "info@bachmai.vn",
    emergency: true,
    notes: "Bệnh viện đa khoa tuyến trung ương.",
  },
  {
    id: 2,
    name: "Bệnh viện Việt Đức",
    type: "benhvien",
    typeLabel: "Bệnh viện",
    address: "16-18 Phủ Doãn, Hoàn Kiếm",
    hotline: "024 3825 3531",
    coords: [21.0285, 105.8479],
    size: 1500,
    rating: 4.7,
    activity: 5,
    openingHours: "24/7",
    website: "https://vietduc.org.vn",
    email: "contact@vietduc.vn",
    emergency: true,
    notes: "Chuyên ngoại khoa.",
  },
  {
    id: 3,
    name: "Bệnh viện Thanh Nhàn",
    type: "benhvien",
    typeLabel: "Bệnh viện",
    address: "42 Thanh Nhàn, Hai Bà Trưng",
    hotline: "024 3971 4363",
    coords: [21.0059, 105.8583],
    size: 800,
    rating: 4.4,
    activity: 4,
    openingHours: "07:00-20:00",
    website: "http://bvthanhnhan.vn",
    email: "info@bvthanhnhan.vn",
    emergency: true,
    notes: "",
  },
  {
    id: 4,
    name: "Phòng khám Đa khoa Medlatec - Cầu Giấy",
    type: "phongkham",
    typeLabel: "Phòng khám",
    address: "99 Trích Sài, Tây Hồ",
    hotline: "1900 565656",
    coords: [21.0535, 105.8215],
    size: 200,
    rating: 4.5,
    activity: 4,
    openingHours: "07:30-18:00",
    website: "https://medlatec.vn",
    email: "service@medlatec.vn",
    emergency: false,
    notes: "Xét nghiệm, chẩn đoán.",
  },
  {
    id: 5,
    name: "Phòng khám Quốc tế Thu Cúc",
    type: "phongkham",
    typeLabel: "Phòng khám",
    address: "286 Thụy Khuê, Tây Hồ",
    hotline: "1900 558896",
    coords: [21.0454, 105.8138],
    size: 150,
    rating: 4.6,
    activity: 4,
    openingHours: "08:00-20:00",
    website: "https://thucuc.com.vn",
    email: "contact@thucuc.com.vn",
    emergency: false,
    notes: "Khám sức khỏe tổng quát, dịch vụ quốc tế.",
  },
  {
    id: 6,
    name: "Nhà thuốc Long Châu Láng Hạ",
    type: "nhathuoc",
    typeLabel: "Nhà thuốc",
    address: "110 Láng Hạ, Đống Đa",
    hotline: "1800 6928",
    coords: [21.0161, 105.8128],
    size: 80,
    rating: 4.2,
    activity: 5,
    openingHours: "07:00-22:00",
    website: "",
    email: "",
    emergency: false,
    notes: "Chuỗi nhà thuốc lớn.",
  },
  {
    id: 7,
    name: "Nhà thuốc Pharmacity Trần Duy Hưng",
    type: "nhathuoc",
    typeLabel: "Nhà thuốc",
    address: "15 Trần Duy Hưng, Cầu Giấy",
    hotline: "1800 6821",
    coords: [21.0125, 105.8026],
    size: 70,
    rating: 4.1,
    activity: 4,
    openingHours: "08:00-21:00",
    website: "https://pharmacity.vn",
    email: "",
    emergency: false,
    notes: "",
  },
  {
    id: 8,
    name: "Bệnh viện E Hà Nội",
    type: "benhvien",
    typeLabel: "Bệnh viện",
    address: "89 Trần Cung, Cầu Giấy",
    hotline: "024 3754 3531",
    coords: [21.0463, 105.7914],
    size: 1000,
    rating: 4.3,
    activity: 4,
    openingHours: "24/7",
    website: "http://benhvienE.vn",
    email: "info@benhvienE.vn",
    emergency: true,
    notes: "",
  },
  {
    id: 9,
    name: "Phòng khám Đa khoa Hoàn Mỹ",
    type: "phongkham",
    typeLabel: "Phòng khám",
    address: "547 Kim Mã, Ba Đình",
    hotline: "024 7304 1116",
    coords: [21.0344, 105.8145],
    size: 120,
    rating: 4.0,
    activity: 3,
    openingHours: "08:00-17:00",
    website: "https://hoanmy.com",
    email: "info@hoanmy.com",
    emergency: false,
    notes: "",
  },
  {
    id: 10,
    name: "Nhà thuốc An Khang Linh Đàm",
    type: "nhathuoc",
    typeLabel: "Nhà thuốc",
    address: "Khu đô thị Linh Đàm, Hoàng Mai",
    hotline: "1900 1572",
    coords: [20.9728, 105.8251],
    size: 60,
    rating: 4.1,
    activity: 3,
    openingHours: "07:30-21:00",
    website: "",
    email: "",
    emergency: false,
    notes: "",
  },
  {
    id: 11,
    name: "Bệnh viện Nhi Trung ương",
    type: "benhvien",
    typeLabel: "Bệnh viện",
    address: "18/879 La Thành, Ba Đình",
    hotline: "024 3825 3531",
    coords: [21.0441, 105.825],
    size: 1200,
    rating: 4.6,
    activity: 5,
    openingHours: "24/7",
    website: "https://vnch.org.vn",
    email: "info@vnch.vn",
    emergency: true,
    notes: "Chuyên khoa nhi.",
  },
  {
    id: 12,
    name: "Bệnh viện Tim Hà Nội",
    type: "benhvien",
    typeLabel: "Bệnh viện",
    address: "78A Giải Phóng, Đống Đa",
    hotline: "024 3942 6555",
    coords: [21.003, 105.841],
    size: 900,
    rating: 4.5,
    activity: 4,
    openingHours: "07:00-17:00",
    website: "",
    email: "",
    emergency: true,
    notes: "",
  },
  {
    id: 13,
    name: "Phòng khám Đa khoa Quốc tế Vinmec Times City",
    type: "phongkham",
    typeLabel: "Phòng khám",
    address: "458 Minh Khai, Hai Bà Trưng",
    hotline: "024 3974 3556",
    coords: [21.005, 105.868],
    size: 300,
    rating: 4.7,
    activity: 4,
    openingHours: "08:00-20:00",
    website: "https://vinmec.com",
    email: "contact@vinmec.com",
    emergency: false,
    notes: "Dịch vụ quốc tế.",
  },
  {
    id: 14,
    name: "Bệnh viện 103",
    type: "benhvien",
    typeLabel: "Bệnh viện",
    address: "261 Phùng Hưng, Hà Đông",
    hotline: "024 3365 1360",
    coords: [20.976, 105.804],
    size: 1100,
    rating: 4.4,
    activity: 4,
    openingHours: "24/7",
    website: "",
    email: "",
    emergency: true,
    notes: "",
  },
  {
    id: 15,
    name: "Phòng khám Đa khoa Bảo Sơn",
    type: "phongkham",
    typeLabel: "Phòng khám",
    address: "12 Nguyễn Thị Định, Thanh Xuân",
    hotline: "024 3558 1234",
    coords: [21.004, 105.81],
    size: 90,
    rating: 4.0,
    activity: 3,
    openingHours: "08:00-18:00",
    website: "",
    email: "",
    emergency: false,
    notes: "",
  },
  {
    id: 16,
    name: "Nhà thuốc Long Châu - Cầu Giấy",
    type: "nhathuoc",
    typeLabel: "Nhà thuốc",
    address: "Dịch Vọng, Cầu Giấy",
    hotline: "1800 6928",
    coords: [21.03, 105.801],
    size: 65,
    rating: 4.2,
    activity: 4,
    openingHours: "08:00-22:00",
    website: "",
    email: "",
    emergency: false,
    notes: "",
  },
  {
    id: 17,
    name: "Phòng khám Đa khoa Quốc tế Hồng Ngọc",
    type: "phongkham",
    typeLabel: "Phòng khám",
    address: "55 Yên Ninh, Ba Đình",
    hotline: "024 3734 3556",
    coords: [21.038, 105.814],
    size: 220,
    rating: 4.3,
    activity: 4,
    openingHours: "07:30-19:00",
    website: "https://hongngochospital.vn",
    email: "info@hongngoc.vn",
    emergency: false,
    notes: "",
  },
  {
    id: 18,
    name: "Bệnh viện Phụ sản Hà Nội",
    type: "benhvien",
    typeLabel: "Bệnh viện",
    address: "929 La Thành, Ba Đình",
    hotline: "024 3833 5695",
    coords: [21.034, 105.82],
    size: 700,
    rating: 4.2,
    activity: 4,
    openingHours: "24/7",
    website: "",
    email: "",
    emergency: true,
    notes: "Chuyên khoa sản.",
  },
  {
    id: 19,
    name: "Phòng khám Đa khoa Quốc tế Vinmec - Times City (chi nhánh)",
    type: "phongkham",
    typeLabel: "Phòng khám",
    address: "148 Minh Khai, Hai Bà Trưng",
    hotline: "024 3974 3556",
    coords: [21.01, 105.868],
    size: 180,
    rating: 4.6,
    activity: 4,
    openingHours: "08:00-20:00",
    website: "https://vinmec.com",
    email: "timescity@vinmec.com",
    emergency: false,
    notes: "",
  },
  {
    id: 20,
    name: "Nhà thuốc An Khang - Giảng Võ",
    type: "nhathuoc",
    typeLabel: "Nhà thuốc",
    address: "Số 5 Giảng Võ, Ba Đình",
    hotline: "1900 1572",
    coords: [21.021, 105.826],
    size: 55,
    rating: 4.0,
    activity: 3,
    openingHours: "08:00-21:00",
    website: "",
    email: "",
    emergency: false,
    notes: "",
  },
  {
    id: 21,
    name: "Bệnh viện Đa khoa Xanh Pôn",
    type: "benhvien",
    typeLabel: "Bệnh viện",
    address: "12 Chu Văn An, Ba Đình",
    hotline: "024 3733 6321",
    coords: [21.033, 105.835],
    size: 850,
    rating: 4.1,
    activity: 4,
    openingHours: "24/7",
    website: "",
    email: "",
    emergency: true,
    notes: "",
  },
  {
    id: 22,
    name: "Phòng khám Đa khoa 108 Military",
    type: "phongkham",
    typeLabel: "Phòng khám",
    address: "1 Trần Bình Trọng, Hai Bà Trưng",
    hotline: "024 3971 1008",
    coords: [21.028, 105.863],
    size: 240,
    rating: 4.3,
    activity: 4,
    openingHours: "08:00-17:00",
    website: "",
    email: "",
    emergency: false,
    notes: "",
  },
  {
    id: 23,
    name: "Nhà thuốc Sức Khỏe",
    type: "nhathuoc",
    typeLabel: "Nhà thuốc",
    address: "Quang Trung - Hà Đông",
    hotline: "1800 9999",
    coords: [20.9715, 105.786],
    size: 40,
    rating: 3.9,
    activity: 3,
    openingHours: "08:00-20:00",
    website: "",
    email: "",
    emergency: false,
    notes: "",
  },
  {
    id: 24,
    name: "Bệnh viện Đa khoa Bắc Thăng Long",
    type: "benhvien",
    typeLabel: "Bệnh viện",
    address: "Cầu Diễn, Nam Từ Liêm",
    hotline: "024 3792 1234",
    coords: [21.05, 105.76],
    size: 600,
    rating: 4.0,
    activity: 3,
    openingHours: "24/7",
    website: "",
    email: "",
    emergency: true,
    notes: "",
  },
  {
    id: 25,
    name: "Phòng khám Family Medical Practice",
    type: "phongkham",
    typeLabel: "Phòng khám",
    address: "74 Vạn Phúc, Hà Đông",
    hotline: "024 3355 7788",
    coords: [20.984, 105.784],
    size: 100,
    rating: 4.2,
    activity: 3,
    openingHours: "08:00-18:00",
    website: "",
    email: "",
    emergency: false,
    notes: "Phòng khám quốc tế, khám tổng quát.",
  },
  {
    id: 26,
    name: "Nhà thuốc Pharmacity - Bạch Mai",
    type: "nhathuoc",
    typeLabel: "Nhà thuốc",
    address: "Gần Bạch Mai",
    hotline: "1800 6821",
    coords: [21.0015, 105.841],
    size: 60,
    rating: 4.1,
    activity: 4,
    openingHours: "07:00-22:00",
    website: "https://pharmacity.vn",
    email: "",
    emergency: false,
    notes: "",
  },
  {
    id: 27,
    name: "Phòng khám Đa khoa Vietstar",
    type: "phongkham",
    typeLabel: "Phòng khám",
    address: "Số 5 Hoàng Diệu, Ba Đình",
    hotline: "024 3822 3344",
    coords: [21.027, 105.84],
    size: 130,
    rating: 4.0,
    activity: 3,
    openingHours: "08:00-17:00",
    website: "",
    email: "",
    emergency: false,
    notes: "",
  },
  {
    id: 28,
    name: "Bệnh viện Mắt Trung ương",
    type: "benhvien",
    typeLabel: "Bệnh viện",
    address: "85A Trần Hưng Đạo, Hoàn Kiếm",
    hotline: "024 3927 5055",
    coords: [21.004, 105.844],
    size: 500,
    rating: 4.3,
    activity: 4,
    openingHours: "07:30-17:00",
    website: "",
    email: "",
    emergency: false,
    notes: "Chuyên khoa mắt.",
  },
  {
    id: 29,
    name: "Phòng khám Sức Khỏe Gia Đình",
    type: "phongkham",
    typeLabel: "Phòng khám",
    address: "Ngõ 165 Thái Hà, Đống Đa",
    hotline: "024 3568 9988",
    coords: [21.017, 105.82],
    size: 70,
    rating: 4.0,
    activity: 3,
    openingHours: "08:00-19:00",
    website: "",
    email: "",
    emergency: false,
    notes: "",
  },
  {
    id: 30,
    name: "Nhà thuốc 365 - Đống Đa",
    type: "nhathuoc",
    typeLabel: "Nhà thuốc",
    address: "Số 1 Phố Xã Đàn, Đống Đa",
    hotline: "1900 6363",
    coords: [21.01, 105.823],
    size: 50,
    rating: 3.8,
    activity: 3,
    openingHours: "07:00-23:00",
    website: "",
    email: "",
    emergency: false,
    notes: "",
  },
];

// === BIẾN TOÀN CỤC ===
let map, markerGroup, userMarker, routingControl, userLatLng, drawnItems;
const markerIndex = new Map();
const statusEl = document.getElementById("status");
const clearRouteBtn = document.getElementById("clearRoute");
const rankingBody = document.getElementById("rankingBody");
const rankCriteriaSelect = document.getElementById("rankCriteria");
const favoriteListEl = document.getElementById("favoriteList");
const FAVORITES_KEY = "medicalFavorites";
let favoriteIds = [];

// Authentication is handled server-side via POST /login
// Frontend will send username/password to the server and react to structured JSON responses.

// === YÊU THÍCH: LOAD / SAVE LOCALSTORAGE ===
function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) {
      favoriteIds = [];
    } else {
      const arr = JSON.parse(raw);
      favoriteIds = Array.isArray(arr) ? arr : [];
    }
  } catch {
    favoriteIds = [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
  } catch {
    // ignore
  }
}

function isFavorite(id) {
  return favoriteIds.includes(id);
}

// === ĐĂNG NHẬP ===
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const user = document.getElementById("usernameInput").value.trim();
  const pass = document.getElementById("passwordInput").value;
  const errEl = document.getElementById("loginError");
  errEl.textContent = '';

  try {
    const res = await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: user, password: pass })
    });
    const data = await res.json();
    if (res.ok) {
      // success
      document.getElementById("loginOverlay").style.display = "none";
      document.getElementById("appContainer").style.display = "flex";
      initMap();
    } else if (res.status === 401) {
      // Wrong credentials - show both IP and user attempts
      const ipAttempts = data.ipAttempts || 0;
      const ipTriesLeft = data.ipTriesLeft != null ? data.ipTriesLeft : (5 - ipAttempts);
      const userAttempts = data.userAttempts || 0;
      const userTriesLeft = data.userTriesLeft != null ? data.userTriesLeft : (5 - userAttempts);
      
      const msg = `${data.message || 'Sai tài khoản/mật khẩu.'}\n\n` +
                  `Lần thử IP: ${ipAttempts}/5 (còn ${ipTriesLeft} lần)\n` +
                  `Lần thử Tài khoản: ${userAttempts}/5 (còn ${userTriesLeft} lần)`;
      errEl.textContent = msg;
      errEl.style.whiteSpace = 'pre-line';
    } else if (res.status === 429) {
      // Blocked - show which type (IP or user) and remaining time
      const blockedFor = data.blockedFor || 60;
      const reason = data.reason || 'unknown';
      
      let msg = `${data.message || 'Bị khóa tạm thời.'}\n\n`;
      if (reason === 'ip_blocked' || reason === 'ip_exceeded') {
        msg += `🔒 IP bị khóa\n`;
      } else if (reason === 'user_blocked' || reason === 'user_exceeded') {
        msg += `🔒 Tài khoản bị khóa\n`;
      }
      msg += `Thử lại sau: ${blockedFor} giây`;
      
      errEl.textContent = msg;
      errEl.style.whiteSpace = 'pre-line';
    } else {
      errEl.textContent = data.message || 'Lỗi đăng nhập.';
    }
  } catch (err) {
    errEl.textContent = 'Lỗi kết nối: ' + (err && err.message);
  }
});

// === KHỞI TẠO BẢN ĐỒ ===
function initMap() {
  map = L.map("map").setView([21.0278, 105.8342], 13);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map);

  markerGroup = L.layerGroup().addTo(map);
  drawnItems = new L.FeatureGroup().addTo(map);

  // Leaflet Draw control: chỉ cho phép vẽ và chỉnh sửa vùng đệm dạng hình tròn
  const drawControl = new L.Control.Draw({
    draw: {
      polygon: false,
      polyline: false,
      rectangle: false,
      marker: false,
      circlemarker: false,
      circle: {
        shapeOptions: {
          color: "#ff7800",
          weight: 2,
          fillColor: "#ff7800",
          fillOpacity: 0.15,
        },
      },
    },
    edit: {
      featureGroup: drawnItems,
      remove: true,
    },
  });
  map.addControl(drawControl);

  // Khi người dùng tự vẽ một vòng tròn, coi đó là vùng đệm và liệt kê điểm trong vùng
  map.on(L.Draw.Event.CREATED, function (e) {
    const layer = e.layer;
    if (!(layer instanceof L.Circle)) return;
    drawnItems.clearLayers();
    drawnItems.addLayer(layer);
    handleBuffer(layer.getLatLng(), layer.getRadius());
  });
  loadFavorites();
  renderMarkers();
  renderRanking();
  renderFavorites();

  document.getElementById("filterSelect").addEventListener("change", () => {
    filterMarkers();
  });
  document.getElementById("searchInput").addEventListener("input", () => {
    filterMarkers();
  });
  document.getElementById("locateBtn").addEventListener("click", () => {
    locateUser();
  });
  document.getElementById("nearestBtn").addEventListener("click", () => {
    findNearest();
  });
  clearRouteBtn.addEventListener("click", () => {
    if (routingControl) routingControl.remove();
    routingControl = null;
    clearRouteBtn.style.display = "none";
  });

  rankCriteriaSelect.addEventListener("change", renderRanking);

  // Buffer buttons
  const buffer500Btn = document.getElementById("buffer500");
  const buffer1000Btn = document.getElementById("buffer1000");
  if (buffer500Btn) {
    buffer500Btn.addEventListener("click", () => createBufferFromUser(500));
  }
  if (buffer1000Btn) {
    buffer1000Btn.addEventListener("click", () => createBufferFromUser(1000));
  }
}

// === ICON RIÊNG CHO TỪNG LOẠI ===
function getIcon(type) {
  const urls = {
    benhvien:
      "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
    phongkham:
      "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",
    nhathuoc:
      "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  };
  return L.icon({
    iconUrl: urls[type] || urls.phongkham,
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  });
}

// === HIỂN THỊ MARKER ===
function renderMarkers() {
  markerGroup.clearLayers();
  markerIndex.clear();
  const filter = document.getElementById("filterSelect").value;
  const search = document
    .getElementById("searchInput")
    .value.toLowerCase()
    .trim();

  medicalLocations.forEach((loc) => {
    if (filter !== "all" && loc.type !== filter) return;
    if (search && !loc.name.toLowerCase().includes(search)) return;

    const marker = L.marker(loc.coords, { icon: getIcon(loc.type) })
      .bindPopup(buildPopup(loc))
      .addTo(markerGroup);
    markerIndex.set(loc.id, marker);
  });
}

function filterMarkers() {
  renderMarkers();
  renderRanking();
}

function buildPopup(loc) {
  const div = L.DomUtil.create("div");
  div.innerHTML = `
    <h3 style="margin:0 0 8px;font-size:1.1rem;color:var(--primary);"><i class="fas fa-hospital"></i> ${
      loc.name
    }</h3>
    <p><strong>Loại:</strong> <span style="color:#0066cc;">${
      loc.typeLabel
    }</span></p>
    <p><strong>Địa chỉ:</strong> ${loc.address}</p>
    <p><strong>Hotline:</strong> ${loc.hotline}</p>
    <div style="display:flex; gap:6px; margin-top:10px;">
      <button class="btn-primary btn-route" style="flex:1;">
        <i class="fas fa-route"></i> Chỉ đường
      </button>
      <button class="btn-outline btn-fav" style="flex:1;">
        ${isFavorite(loc.id) ? "★ Đã lưu" : "⭐ Lưu điểm này"}
      </button>
    </div>
  `;
  div.querySelector(".btn-route").addEventListener("click", () => {
    locateUser().then(() => drawRoute(userLatLng, loc.coords));
  });
  const favBtn = div.querySelector(".btn-fav");
  favBtn.addEventListener("click", () => {
    toggleFavorite(loc.id, favBtn);
  });
  return div;
}

// === TÍNH KHOẢNG CÁCH THỰC TẾ (km) ===
function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return (R * c).toFixed(2);
}

// === DANH SÁCH YÊU THÍCH ===
function toggleFavorite(id, buttonEl) {
  const idx = favoriteIds.indexOf(id);
  if (idx === -1) {
    favoriteIds.push(id);
    if (statusEl) {
      statusEl.className = "status success";
      statusEl.innerHTML =
        '<i class="fas fa-star"></i> Đã thêm vào danh sách yêu thích.';
    }
  } else {
    favoriteIds.splice(idx, 1);
    if (statusEl) {
      statusEl.className = "status info";
      statusEl.innerHTML =
        '<i class="fas fa-star-half-alt"></i> Đã bỏ khỏi danh sách yêu thích.';
    }
  }
  saveFavorites();
  if (buttonEl) {
    buttonEl.textContent = isFavorite(id) ? "★ Đã lưu" : "⭐ Lưu điểm này";
  }
  renderFavorites();
}

function renderFavorites() {
  if (!favoriteListEl) return;
  if (!favoriteIds.length) {
    favoriteListEl.innerHTML =
      '<li style="font-size:0.8rem;color:var(--gray);">Chưa có điểm nào được lưu.</li>';
    return;
  }
  const items = favoriteIds
    .map((id) => medicalLocations.find((l) => l.id === id))
    .filter(Boolean);
  favoriteListEl.innerHTML = items
    .map(
      (loc) => `
      <li>
        <div>
          <div class="favorite-name">${loc.name}</div>
          <div class="favorite-type">${loc.typeLabel}</div>
        </div>
        <div style="display:flex; gap:4px;">
          <button class="btn-outline" onclick="window.focusLocation(${loc.id})">
            <i class="fas fa-map-marker-alt"></i>
          </button>
          <button class="btn-danger" onclick="window.removeFavorite(${loc.id})">
            <i class="fas fa-trash-alt"></i>
          </button>
        </div>
      </li>
    `
    )
    .join("");
}

// === BẢNG XẾP HẠNG ƯU TIÊN ===
function renderRanking() {
  if (!rankingBody) return;
  const criterion = rankCriteriaSelect.value;

  const filter = document.getElementById("filterSelect").value;
  const search = document
    .getElementById("searchInput")
    .value.toLowerCase()
    .trim();

  let list = medicalLocations.filter((loc) => {
    if (filter !== "all" && loc.type !== filter) return false;
    if (search && !loc.name.toLowerCase().includes(search)) return false;
    return true;
  });

  if (list.length === 0) {
    rankingBody.innerHTML =
      '<tr><td colspan="3">Không có cơ sở phù hợp bộ lọc.</td></tr>';
    return;
  }

  if (criterion === "distance") {
    if (!userLatLng) {
      rankingBody.innerHTML =
        '<tr><td colspan="3">Cần bật "Vị trí của tôi" để xếp hạng theo khoảng cách.</td></tr>';
      return;
    }
    list = list
      .map((loc) => {
        const d = parseFloat(
          haversine(userLatLng[0], userLatLng[1], loc.coords[0], loc.coords[1])
        );
        return { ...loc, _distance: d };
      })
      .sort((a, b) => a._distance - b._distance);
  } else if (criterion === "size") {
    list = list.sort((a, b) => (b.size || 0) - (a.size || 0));
  } else if (criterion === "rating") {
    list = list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  } else if (criterion === "activity") {
    list = list.sort((a, b) => (b.activity || 0) - (a.activity || 0));
  }

  const top = list.slice(0, 5);
  rankingBody.innerHTML = top
    .map((loc, idx) => {
      let metricText = "";
      if (criterion === "distance" && loc._distance != null) {
        metricText = `${loc._distance.toFixed(2)} km`;
      } else if (criterion === "size") {
        metricText = `Quy mô: ${loc.size || "N/A"} giường`;
      } else if (criterion === "rating") {
        metricText = `Uy tín: ${(loc.rating || 0).toFixed(1)} ★`;
      } else if (criterion === "activity") {
        const level =
          loc.activity >= 5
            ? "Rất cao"
            : loc.activity >= 4
            ? "Cao"
            : loc.activity >= 3
            ? "Trung bình"
            : "Thấp";
        metricText = `Tần suất: ${level}`;
      }
      return `
        <tr onclick="window.focusLocation(${loc.id})" style="cursor:pointer;">
          <td>${idx + 1}</td>
          <td>
            <div class="ranking-name">${loc.name}</div>
            <div class="ranking-type">${loc.typeLabel}</div>
          </td>
          <td>${metricText}</td>
        </tr>
      `;
    })
    .join("");
}

// === ĐỊNH VỊ NGƯỜI DÙNG ===
function locateUser() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation)
      return reject("Trình duyệt không hỗ trợ định vị");

    statusEl.className = "status loading";
    statusEl.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Đang xác định vị trí của bạn...`;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        userLatLng = [pos.coords.latitude, pos.coords.longitude];
        placeUserMarker(userLatLng);
        statusEl.className = "status success";
        statusEl.innerHTML = `<i class="fas fa-check-circle"></i> Đã xác định vị trí thành công!`;
        if (rankCriteriaSelect.value === "distance") {
          renderRanking();
        }
        resolve(userLatLng);
      },
      () => {
        statusEl.className = "status info";
        statusEl.innerHTML = `<i class="fas fa-exclamation-triangle"></i> Không thể lấy vị trí. Vui lòng bật GPS.`;
        reject("Lỗi định vị");
      },
      { timeout: 10000 }
    );
  });
}

function placeUserMarker(coords) {
  if (userMarker) userMarker.setLatLng(coords);
  else {
    userMarker = L.marker(coords, {
      icon: L.icon({
        iconUrl:
          "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png",
        iconSize: [30, 49],
        iconAnchor: [15, 49],
        shadowUrl:
          "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
      }),
    })
      .addTo(map)
      .bindPopup("<b>Bạn đang ở đây</b>")
      .openPopup();
  }
  map.setView(coords, 16, { animate: true });
}

// === TÌM GẦN NHẤT ===
function findNearest() {
  if (!userLatLng) return locateUser().then(findNearest);

  statusEl.className = "status loading";
  statusEl.innerHTML = `<i class="fas fa-search"></i> Đang tìm cơ sở y tế gần nhất...`;

  let nearest = null;
  let minDist = Infinity;

  medicalLocations.forEach((loc) => {
    const dist = haversine(
      userLatLng[0],
      userLatLng[1],
      loc.coords[0],
      loc.coords[1]
    );
    if (dist < minDist) {
      minDist = dist;
      nearest = loc;
    }
  });

  if (nearest) {
    statusEl.className = "status success";
    statusEl.innerHTML = `<i class="fas fa-map-marker-alt"></i> Gần nhất: <b>${nearest.name}</b> – ${minDist} km`;
    map.setView(nearest.coords, 16);
    const marker = markerIndex.get(nearest.id);
    if (marker) marker.openPopup();
    drawRoute(userLatLng, nearest.coords);
  }
}

// === VẼ ĐƯỜNG ĐI ===
function drawRoute(from, to) {
  if (routingControl) routingControl.remove();
  routingControl = L.Routing.control({
    waypoints: [L.latLng(from[0], from[1]), L.latLng(to[0], to[1])],
    router: L.Routing.osrmv1({
      serviceUrl: "https://router.project-osrm.org/route/v1",
      language: "vi",
    }),
    lineOptions: {
      styles: [{ color: "#0066cc", weight: 6, opacity: 0.8 }],
    },
    createMarker: () => null,
    addWaypoints: false,
    routeWhileDragging: false,
    show: true,
  }).addTo(map);
  clearRouteBtn.style.display = "flex";
}

// === VÙNG ĐỆM (BUFFER) TỪ VỊ TRÍ NGƯỜI DÙNG ===
function createBufferFromUser(radiusMeters) {
  if (!userLatLng) {
    locateUser()
      .then(() => createBufferFromUser(radiusMeters))
      .catch(() => {
        // lỗi định vị đã hiển thị ở status
      });
    return;
  }
  const centerLatLng = L.latLng(userLatLng[0], userLatLng[1]);
  drawnItems.clearLayers();
  const circle = L.circle(centerLatLng, {
    radius: radiusMeters,
    color: "#ff7800",
    weight: 2,
    fillColor: "#ff7800",
    fillOpacity: 0.15,
  });
  drawnItems.addLayer(circle);
  map.fitBounds(circle.getBounds(), { padding: [20, 20] });
  handleBuffer(centerLatLng, radiusMeters);
}

// Tính và hiển thị danh sách các cơ sở y tế nằm trong vùng đệm
function handleBuffer(centerLatLng, radiusMeters) {
  if (!map) return;
  const inside = medicalLocations.filter((loc) => {
    const d = map.distance(centerLatLng, loc.coords);
    return d <= radiusMeters;
  });

  const km = (radiusMeters / 1000).toFixed(2);
  if (inside.length === 0) {
    statusEl.className = "status info";
    statusEl.innerHTML = `<i class="fas fa-circle-notch"></i> Không có cơ sở y tế nào trong bán kính ${km} km.`;
    return;
  }

  const names = inside.map((l) => l.name).join(", ");
  statusEl.className = "status success";
  statusEl.innerHTML = `<i class="fas fa-circle-notch"></i> Có <b>${inside.length}</b> cơ sở y tế trong bán kính ${km} km: ${names}`;

  // Mở popup cơ sở gần tâm nhất trong vùng
  let nearest = null;
  let minDist = Infinity;
  inside.forEach((loc) => {
    const d = map.distance(centerLatLng, loc.coords);
    if (d < minDist) {
      minDist = d;
      nearest = loc;
    }
  });
  if (nearest) {
    const marker = markerIndex.get(nearest.id);
    if (marker) {
      marker.openPopup();
    }
  }
}

// Cho phép click vào dòng trong bảng xếp hạng để zoom tới cơ sở
window.focusLocation = function (id) {
  const loc = medicalLocations.find((l) => l.id === id);
  const marker = markerIndex.get(id);
  if (!loc || !marker || !map) return;
  map.setView(loc.coords, 16, { animate: true });
  marker.openPopup();
};

window.removeFavorite = function (id) {
  toggleFavorite(id);
};
