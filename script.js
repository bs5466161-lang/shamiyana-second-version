const CONFIG = {
  proprietorEn: "Sri. B. Srinivas Kumar",
  proprietorTe: "శ్రీ B. శ్రీనివాస్ కుమార్",
  whatsapp: "919247461483",
};

const CATEGORIES = [
  { id: "all", en: "All", te: "అన్నీ" },
  { id: "shamiyana", en: "Shamiyana & Tents", te: "షామియానా & టెంట్లు" },
  { id: "cooling", en: "Fans & Cooling", te: "ఫ్యాన్లు & కూలింగ్" },
  { id: "lighting", en: "Lighting", te: "లైటింగ్" },
  { id: "furniture", en: "Tables & Furniture", te: "టేబుల్స్ & ఫర్నిచర్" },
  { id: "stage", en: "Stage & Decoration", te: "స్టేజ్ & అలంకరణ" },
  { id: "sound", en: "Sound System", te: "సౌండ్ సిస్టమ్" },
  { id: "catering", en: "Catering Materials", te: "కేటరింగ్ సామగ్రి" },
];

const PRODUCTS = [
  { id: "shamiyana-tents", cat: "shamiyana", en: "Shamiyana Tents", te: "షామియానా టెంట్లు", descEn: "Spacious wedding shamiyana tents with white and royal gold draping.", descTe: "తెలుపు మరియు బంగారు రంగు కర్టెన్లతో విశాలమైన షామియానా టెంట్లు.", img: "../public/images/products/shamiyana-tents.jpg" },
  { id: "waterproof-tents", cat: "shamiyana", en: "Waterproof Tents", te: "వాటర్‌ప్రూఫ్ టెంట్లు", descEn: "All-weather waterproof tents for outdoor weddings and functions.", descTe: "వర్షం మరియు ఎండ నుండి రక్షించే వాటర్‌ప్రూఫ్ టెంట్లు.", img: "../public/images/products/waterproof-tents.jpg" },
  { id: "air-coolers", cat: "cooling", en: "Air Coolers & Pedestal Fans", te: "ఎయిర్ కూలర్లు & ఫ్యాన్లు", descEn: "High-capacity air coolers and pedestal fans for guest comfort.", descTe: "అతిథుల సౌకర్యం కోసం ఎయిర్ కూలర్లు మరియు పెడెస్టల్ ఫ్యాన్లు.", img: "../public/images/products/air-coolers.jpg" },
  { id: "led-lights", cat: "lighting", en: "LED & RGB Stage Lights", te: "LED & RGB స్టేజ్ లైట్లు", descEn: "Warm golden and vibrant RGB stage lighting for evening receptions.", descTe: "సాయంత్రం వేడుకల కోసం గోల్డెన్ మరియు RGB స్టేజ్ లైట్లు.", img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80" },
  { id: "steel-tables", cat: "furniture", en: "Steel Tables & Banquet Seating", te: "స్టీల్ టేబుల్స్ & కుర్చీలు", descEn: "Clean stainless steel tables, dining tables, and draped chairs.", descTe: "శుభ్రమైన స్టీల్ టేబుల్స్, డైనింగ్ టేబుల్స్ మరియు కుర్చీలు.", img: "../public/images/products/steel-tables.jpg" },
  { id: "wedding-stage", cat: "stage", en: "Wedding Stage & Mandapam", te: "వివాహ వేదిక & మండపం", descEn: "Floral backdrops, entrance arches, and mandapam decorations.", descTe: "పూల అలంకరణలు, స్వాగత ద్వారాలు మరియు మండపం సెటప్.", img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80" },
  { id: "dj-speakers", cat: "sound", en: "DJ Speakers & Sound System", te: "DJ స్పీకర్లు & సౌండ్ సిస్టమ్", descEn: "Clear PA sound boxes, DJ speakers, amplifiers, and microphones.", descTe: "స్పష్టమైన సౌండ్ కోసం DJ స్పీకర్లు, యాంప్లిఫయర్లు మరియు మైకులు.", img: "../public/images/products/dj-speakers.jpg" },
  { id: "biryani-vessels", cat: "catering", en: "Steel Biryani & Catering Vessels", te: "స్టీల్ బిర్యానీ & కేటరింగ్ పాత్రలు", descEn: "Heavy-duty stainless steel biryani handis and serving vessels.", descTe: "విందు వంటకాల కోసం స్టెయిన్‌లెస్ స్టీల్ బిర్యానీ పాత్రలు.", img: "../public/images/products/steel-biryani-vessels.jpg" },
];

let currentLang = "en";
let activeCat = "all";

function waLink(productName) {
  const msg = `Hello Sai Lakshmi Kusuma Shamiyana's,\n\nI am interested in hiring ${productName}.\n\nPlease share the rental price, availability and details.\n\nThank you.`;
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
}

function renderPills() {
  const wrap = document.getElementById("categoryPills");
  wrap.innerHTML = CATEGORIES.map(
    (c) => `<button type="button" class="pill-btn ${activeCat === c.id ? "active" : ""}" onclick="setCategory('${c.id}')">${currentLang === "en" ? c.en : c.te}</button>`
  ).join("");
}

function renderProducts() {
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const list = PRODUCTS.filter((p) => {
    const catOk = activeCat === "all" || p.cat === activeCat;
    const qOk = !q || p.en.toLowerCase().includes(q) || p.te.toLowerCase().includes(q);
    return catOk && qOk;
  });

  document.getElementById("productGrid").innerHTML = list.map((p) => {
    const title = currentLang === "en" ? p.en : p.te;
    const desc = currentLang === "en" ? p.descEn : p.descTe;
    const catObj = CATEGORIES.find((c) => c.id === p.cat);
    const catName = currentLang === "en" ? catObj.en : catObj.te;
    return `
      <article class="card">
        <div class="card-img" onclick="openModal('${p.id}')">
          <img src="${p.img}" alt="${p.en}" loading="lazy" />
        </div>
        <div class="card-body">
          <span class="card-cat">${catName}</span>
          <h3>${title}</h3>
          <p>${desc}</p>
          <a href="${waLink(p.en)}" target="_blank" rel="noopener noreferrer" class="btn-gold">${currentLang === "en" ? "Enquire Now" : "ఎంక్వైరీ చేయండి"}</a>
        </div>
      </article>
    `;
  }).join("");
}

window.setCategory = function(id) {
  activeCat = id;
  renderPills();
  renderProducts();
};

window.openModal = function(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  document.getElementById("modalImg").src = p.img;
  document.getElementById("modalTitle").textContent = currentLang === "en" ? p.en : p.te;
  document.getElementById("modalDesc").textContent = currentLang === "en" ? p.descEn : p.descTe;
  document.getElementById("modalWa").href = waLink(p.en);
  document.getElementById("lightboxModal").classList.add("open");
};

document.getElementById("closeModal").addEventListener("click", () => {
  document.getElementById("lightboxModal").classList.remove("open");
});

document.getElementById("searchInput").addEventListener("input", renderProducts);

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentLang = btn.dataset.lang;
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b === btn));
    document.getElementById("proprietorName").textContent = currentLang === "en" ? CONFIG.proprietorEn : CONFIG.proprietorTe;
    renderPills();
    renderProducts();
  });
});

document.getElementById("hamburgerBtn").addEventListener("click", () => {
  document.getElementById("mobileDrawer").classList.toggle("open");
});

document.getElementById("enquiryForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("fName").value;
  const phone = document.getElementById("fPhone").value;
  const date = document.getElementById("fDate").value;
  const loc = document.getElementById("fLocation").value;
  const eq = document.getElementById("fEquipment").value;
  const details = document.getElementById("fDetails").value;
  const msg = `New Event Enquiry:\nName: ${name}\nPhone: ${phone}\nDate: ${date}\nLocation: ${loc}\nEquipment: ${eq}\nDetails: ${details}`;
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
});

// Gentle scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

renderPills();
renderProducts();
