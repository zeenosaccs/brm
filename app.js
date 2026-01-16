// app.js — projects gallery + modal + forms

const projects = [
  {
    title: "Kitchen refurbishment",
    subtitle: "Full strip-out, plumbing, electrics & finish",
    img: "https://images.unsplash.com/photo-1556912167-f556f1f39df1?q=80&w=1400&auto=format&fit=crop",
    bullets: ["New layout & units", "Plumbing + electrics", "Clean finish & tidy site"]
  },
  {
    title: "Rear extension build",
    subtitle: "Structure, roofing, insulation & plaster",
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1400&auto=format&fit=crop",
    bullets: ["Groundworks & structure", "Roofing & insulation", "Plaster + finishing"]
  },
  {
    title: "Full house renovation",
    subtitle: "Refurbishment with project management",
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1400&auto=format&fit=crop",
    bullets: ["Programme planning", "Trade coordination", "Weekly updates"]
  }
];

const $ = (id) => document.getElementById(id);

function openModal(p) {
  $("modalBody").innerHTML = `
    <div style="display:grid;grid-template-columns:1.2fr .8fr;gap:16px">
      <div style="border-radius:26px;overflow:hidden;border:1px solid rgba(255,255,255,.10);background:rgba(255,255,255,.04)">
        <img src="${p.img}" alt="${p.title}" style="width:100%;height:100%;object-fit:cover;display:block">
      </div>
      <div>
        <h3 style="margin:0 0 8px">${p.title}</h3>
        <p style="margin:0;color:rgba(255,255,255,.65);line-height:1.7">${p.subtitle}</p>
        <div style="height:1px;background:rgba(255,255,255,.10);margin:14px 0"></div>
        <div style="display:grid;gap:8px">
          ${p.bullets.map(b => `<div style="padding:10px 12px;border-radius:14px;background:rgba(0,0,0,.22);border:1px solid rgba(255,255,255,.09)">${b}</div>`).join("")}
        </div>
        <div style="height:1px;background:rgba(255,255,255,.10);margin:14px 0"></div>
        <a class="btn" href="#contact"><span class="glow" aria-hidden="true"></span>Request a quote</a>
      </div>
    </div>
  `;
  $("modal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  $("modal").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function renderGallery() {
  const g = $("gallery");
  if (!g) return;

  g.innerHTML = projects.map((p, i) => `
    <article class="g-item" data-i="${i}" role="button" tabindex="0" aria-label="${p.title}">
      <div class="g-media"><img src="${p.img}" alt="${p.title}" loading="lazy"></div>
      <div class="g-body">
        <h3 class="g-title">${p.title}</h3>
        <p class="g-sub">${p.subtitle}</p>
      </div>
    </article>
  `).join("");

  g.querySelectorAll(".g-item").forEach(el => {
    const i = Number(el.getAttribute("data-i"));
    el.addEventListener("click", () => openModal(projects[i]));
    el.addEventListener("keydown", (e) => { if (e.key === "Enter") openModal(projects[i]); });
  });
}

function wireForms() {
  // Quick quote (mailto)
  const quick = $("quickQuote");
  if (quick) {
    quick.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(quick);
      const subject = encodeURIComponent(`BRM Quick Estimate — ${fd.get("type")}`);
      const body = encodeURIComponent(
        `Project type: ${fd.get("type")}\nBudget: ${fd.get("budget")}\nPostcode: ${fd.get("postcode")}\n\nDetails:\n${fd.get("desc") || ""}\n`
      );
      window.location.href = `mailto:info@buildrenovatemanage.co.uk?subject=${subject}&body=${body}`;
    });
  }

  // Enquiry form (mailto)
  const enquiry = $("enquiryForm");
  if (enquiry) {
    enquiry.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(enquiry);
      const subject = encodeURIComponent(`BRM Quote Request — ${fd.get("name")}`);
      const body = encodeURIComponent(
        `Name: ${fd.get("name")}\nEmail: ${fd.get("email")}\nPhone: ${fd.get("phone")}\n\nProject details:\n${fd.get("message") || ""}\n`
      );
      window.location.href = `mailto:info@buildrenovatemanage.co.uk?subject=${subject}&body=${body}`;
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderGallery();
  wireForms();

  $("modalClose")?.addEventListener("click", closeModal);
  $("modalX")?.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
});
