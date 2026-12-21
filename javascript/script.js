// 1. Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const siteHeader = document.getElementById("siteHeader");

function setMenuState(isOpen) {
  navMenu.classList.toggle("open", isOpen);
  menuToggle.innerHTML = isOpen ? "&times;" : "&#9776;";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

menuToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  setMenuState(!navMenu.classList.contains("open"));
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuState(false));
});

document.addEventListener("click", (e) => {
  if (!siteHeader.contains(e.target) && navMenu.classList.contains("open")) {
    setMenuState(false);
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900 && navMenu.classList.contains("open")) {
    setMenuState(false);
  }
});

// 2. Related Services Data & Filtering
const relatedServices = [
  {
    title: "Non-Destructive Testing (NDT)",
    desc: "Radiographic (RT), Ultrasonic (UT), Magnetic Particle (MPI), and Dye Penetrant (DPI) weld inspection and thickness checks.",
    category: "integrity",
    label: "Inspection & Corrosion",
  },
  {
    title: "Corrosion Control & Cathodic Protection",
    desc: "Grit blasting, industrial coating, holiday detection, pipe wrapping, sacrificial anodes, and ICCP systems.",
    category: "integrity",
    label: "Inspection & Corrosion",
  },
  {
    title: "SCADA & Leak Detection Systems",
    desc: "Instrumentation calibration, RTU telemetry installation, and automated pipeline leak monitoring.",
    category: "integrity",
    label: "Inspection & Corrosion",
  },
  {
    title: "Civil Works & ROW Maintenance",
    desc: "Bush clearing, access road grading, drainage construction, trenching, and right-of-way encroachment monitoring.",
    category: "mechanical",
    label: "Civil & Mechanical",
  },
  {
    title: "Valve & Mechanical Maintenance",
    desc: "Gate/ball/relief valve servicing, flange management, bolt torquing, manifold fabrication, and pump skid installation.",
    category: "mechanical",
    label: "Civil & Mechanical",
  },
  {
    title: "Environmental & Spill Response",
    desc: "Oil spill containment and clean-up, soil remediation, waste management, and EIA compliance support.",
    category: "support",
    label: "Support & Logistics",
  },
  {
    title: "Manpower Supply & Procurement",
    desc: "Certified welders, riggers, fitters, and sourcing of line pipes, flanges, valves, fittings, and gaskets.",
    category: "support",
    label: "Support & Logistics",
  },
  {
    title: "Marine & Swamp Logistics",
    desc: "Tugboats, barges, houseboats, and swamp buggy/dredger support for coastal and delta terrains.",
    category: "support",
    label: "Support & Logistics",
  },
];

const relatedGrid = document.getElementById("relatedGrid");
const serviceFilterBtns = document.querySelectorAll(
  "#serviceFilters .filter-btn",
);

function renderRelated(filter) {
  const items =
    filter === "all"
      ? relatedServices
      : relatedServices.filter((item) => item.category === filter);

  relatedGrid.innerHTML = items
    .map(
      (item) => `
        <div class="service-card">
          <div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
          </div>
          <span class="badge">${item.label}</span>
        </div>
      `,
    )
    .join("");
}

serviceFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    serviceFilterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderRelated(btn.dataset.filter);
  });
});

renderRelated("all");

// 3. Gallery Data, Filtering & Lightbox
const galleryItems = [
  {
    src: "https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?auto=format&fit=crop&w=1000&q=80",
    title: "Onshore Drilling Rig Operations",
    category: "drilling",
    label: "Drilling",
  },
  {
    src: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1000&q=80",
    title: "Certified Pipeline Welding",
    category: "welding",
    label: "Pipeline Welding",
  },
  {
    src: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80",
    title: "Industrial Facility & QA Inspection",
    category: "facilities",
    label: "Facilities & Inspection",
  },
  {
    src: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1000&q=80",
    title: "Refinery & Piping Infrastructure",
    category: "facilities",
    label: "Facilities & Inspection",
  },
  {
    src: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=80",
    title: "Spool Fabrication & Joint Welding",
    category: "welding",
    label: "Pipeline Welding",
  },
  {
    src: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1000&q=80",
    title: "Wellsite Construction & Civil Prep",
    category: "drilling",
    label: "Drilling",
  },
];

const galleryGrid = document.getElementById("galleryGrid");
const galleryFilterBtns = document.querySelectorAll(
  "#galleryFilters .filter-btn",
);
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxClose = document.getElementById("lightboxClose");

function renderGallery(filter) {
  const items =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  galleryGrid.innerHTML = items
    .map(
      (item) => `
        <div class="gallery-item" data-src="${item.src}" data-title="${item.title}">
          <img src="${item.src}" alt="${item.title}" />
          <div class="gallery-caption">
            <h4>${item.title}</h4>
            <span>${item.label}</span>
          </div>
        </div>
      `,
    )
    .join("");

  galleryGrid.querySelectorAll(".gallery-item").forEach((card) => {
    card.addEventListener("click", () => {
      lightboxImg.src = card.dataset.src;
      lightboxImg.alt = card.dataset.title;
      lightboxTitle.textContent = card.dataset.title;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });
}

galleryFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    galleryFilterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderGallery(btn.dataset.gfilter);
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("open")) {
    closeLightbox();
  }
});

renderGallery("all");

// 4. Quote Form Submission Feedback
const quoteForm = document.getElementById("quoteForm");
const formFeedback = document.getElementById("formFeedback");

quoteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("fullName").value.trim();
  const service = document.getElementById("service").value;

  formFeedback.className = "form-feedback success";
  formFeedback.textContent = `Thank you, ${name}. Your inquiry for "${service}" has been received. Our DRILLGEN engineering team will contact you shortly.`;
  quoteForm.reset();
});

// 5. Dynamic Footer Year
document.getElementById("year").textContent = new Date().getFullYear();
