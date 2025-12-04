// Simple example datasets to auto-populate sections
const services = [
  { id: 1, title: "Web Design", desc: "Modern, responsive designs using Bootstrap components.", icon: "palette" },
  { id: 2, title: "Web Development", desc: "Full-stack development and API integrations.", icon: "code" },
  { id: 3, title: "SEO Optimization", desc: "On-page SEO, performance, and accessibility.", icon: "graph-up" },
  { id: 4, title: "E-Commerce", desc: "Payment, products, and orders with secure flows.", icon: "bag" },
  { id: 5, title: "Cloud & DevOps", desc: "Deployments, CI/CD, and observability.", icon: "cloud" },
  { id: 6, title: "Support & Maintenance", desc: "SLAs, bug fixes, and version upgrades.", icon: "life-preserver" }
];

const portfolio = [
  { id: 101, title: "Learning App UI", category: "Education", img: "https://picsum.photos/seed/p1/600/400" },
  { id: 102, title: "E-Shop Landing", category: "E-Commerce", img: "https://picsum.photos/seed/p2/600/400" },
  { id: 103, title: "Analytics Dashboard", category: "SaaS", img: "https://picsum.photos/seed/p3/600/400" },
  { id: 104, title: "Clinic Booking", category: "Healthcare", img: "https://picsum.photos/seed/p4/600/400" },
  { id: 105, title: "NGO Portal", category: "Nonprofit", img: "https://picsum.photos/seed/p5/600/400" },
  { id: 106, title: "Food Delivery", category: "Delivery", img: "https://picsum.photos/seed/p6/600/400" }
];

const posts = [
  { id: 201, title: "Why Bootstrap 5 Rocks", date: "2025-09-01", excerpt: "Utility classes, RTL, and powerful components.", img: "https://picsum.photos/seed/b1/600/400" },
  { id: 202, title: "Accessibility First", date: "2025-09-12", excerpt: "WCAG 2.2 in practice for real users.", img: "https://picsum.photos/seed/b2/600/400" },
  { id: 203, title: "From Figma to Browser", date: "2025-10-02", excerpt: "Translating design systems into code.", img: "https://picsum.photos/seed/b3/600/400" }
];

function populateServices(containerId) {
  const root = document.getElementById(containerId);
  if (!root) return;
  root.innerHTML = services.map(s => `
    <div class="col-md-6 col-lg-4">
      <div class="card h-100 shadow-sm">
        <div class="card-body">
          <div class="d-flex align-items-center mb-3">
            <i class="bi bi-${s.icon} fs-3 me-2"></i>
            <h5 class="card-title mb-0">${s.title}</h5>
          </div>
          <p class="card-text">${s.desc}</p>
          <a href="service-details.html?id=${s.id}" class="btn btn-primary">Learn more</a>
        </div>
      </div>
    </div>
  `).join("");
}

function populatePortfolio(containerId) {
  const root = document.getElementById(containerId);
  if (!root) return;
  root.innerHTML = portfolio.map(p => `
    <div class="col-sm-6 col-lg-4">
      <div class="card h-100 shadow-sm">
        <img src="${p.img}" class="card-img-top" alt="${p.title}" />
        <div class="card-body">
          <span class="badge text-bg-secondary">${p.category}</span>
          <h5 class="card-title mt-2">${p.title}</h5>
          <a class="btn btn-outline-primary btn-sm" href="#">Preview</a>
        </div>
      </div>
    </div>
  `).join("");
}

function populatePosts(containerId) {
  const root = document.getElementById(containerId);
  if (!root) return;
  root.innerHTML = posts.map(p => `
    <div class="col-md-6 col-lg-4">
      <div class="card h-100 shadow-sm">
        <img src="${p.img}" class="card-img-top" alt="${p.title}" />
        <div class="card-body">
          <h5 class="card-title">${p.title}</h5>
          <p class="text-muted small mb-2">${p.date}</p>
          <p class="card-text">${p.excerpt}</p>
          <a class="btn btn-link p-0" href="blog-details.html?id=${p.id}">Read more</a>
        </div>
      </div>
    </div>
  `).join("");
}

function getQueryParam(name) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

function loadServiceDetails(containerId) {
  const id = Number(getQueryParam("id")) || services[0].id;
  const s = services.find(x => x.id === id) || services[0];
  const root = document.getElementById(containerId);
  if (!root) return;
  root.innerHTML = `
    <div class="card shadow-sm">
      <div class="card-body">
        <h3 class="card-title mb-3">${s.title}</h3>
        <p class="lead">Comprehensive ${s.title.toLowerCase()} tailored to your needs.</p>
        <hr/>
        <div class="row g-4">
          <div class="col-md-8">
            <p>We deliver best practices with Bootstrap components, clean semantics, and progressive enhancement.</p>
            <div class="accordion" id="faq">
              <div class="accordion-item">
                <h2 class="accordion-header" id="q1">
                  <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#a1">What do I get?</button>
                </h2>
                <div id="a1" class="accordion-collapse collapse show" data-bs-parent="#faq">
                  <div class="accordion-body">Design, development, documentation, and deployment guidance.</div>
                </div>
              </div>
              <div class="accordion-item">
                <h2 class="accordion-header" id="q2">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#a2">How long?</button>
                </h2>
                <div id="a2" class="accordion-collapse collapse" data-bs-parent="#faq">
                  <div class="accordion-body">Typical delivery time ranges from 2–6 weeks depending on scope.</div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="list-group">
              ${services.map(x => `<a class="list-group-item list-group-item-action ${x.id===s.id?'active':''}" href="service-details.html?id=${x.id}">${x.title}</a>`).join("")}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function loadPostDetails(containerId) {
  const id = Number(getQueryParam("id")) || posts[0].id;
  const p = posts.find(x => x.id === id) || posts[0];
  const root = document.getElementById(containerId);
  if (!root) return;
  root.innerHTML = `
    <article>
      <h2>${p.title}</h2>
      <p class="text-muted">${p.date}</p>
      <img src="${p.img}" class="img-fluid rounded mb-3" alt="${p.title}" />
      <p>Bootstrap empowers teams to deliver consistent, responsive UI at speed. In this post, we explore utilities, components, and layout techniques.</p>
      <p>We also look at accessibility, performance, and how to organize your project structure.</p>
    </article>
  `;
}