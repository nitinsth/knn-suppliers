const categories = [
  { icon: "◈", title: "Plumbing materials", description: "Supplies for plumbing and water systems." },
  { icon: "▤", title: "PVC pipes & fittings", description: "Pipes, connectors and related fittings." },
  { icon: "⌁", title: "GI wires & nails", description: "Common wire and fastening materials." },
  { icon: "⚒", title: "Construction hardware", description: "Hardware for housing and building work." },
  { icon: "🔧", title: "Hand tools", description: "Tools for everyday construction tasks." },
  { icon: "▱", title: "Roofing materials", description: "Materials and accessories for roofing." }
];

const categoryGrid = document.getElementById("categoryGrid");
categoryGrid.innerHTML = categories.map(item => `
  <article class="category-card">
    <div class="category-icon" aria-hidden="true">${item.icon}</div>
    <h3>${item.title}</h3>
    <p>${item.description}</p>
  </article>
`).join("");

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
