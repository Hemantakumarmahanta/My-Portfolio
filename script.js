const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

const header = $(".site-header");
const backTop = $("#backTop");
const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", scrollY > 20);
  backTop.classList.toggle("show", scrollY > 600);

  const sections = $$("main section[id]");
  let current = "home";
  sections.forEach(section => {
    if (scrollY >= section.offsetTop - 180) current = section.id;
  });
  $$(".nav-links a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
});

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});
$$(".nav-links a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));
backTop.addEventListener("click", () => scrollTo({top:0, behavior:"smooth"}));

$("#year").textContent = new Date().getFullYear();

const themeToggle = $("#themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") document.body.classList.add("light");
themeToggle.textContent = document.body.classList.contains("light") ? "☾" : "☼";
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const light = document.body.classList.contains("light");
  localStorage.setItem("portfolio-theme", light ? "light" : "dark");
  themeToggle.textContent = light ? "☾" : "☼";
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {threshold:.12});
$$(".reveal").forEach(el => observer.observe(el));

$$(".filter").forEach(button => {
  button.addEventListener("click", () => {
    $$(".filter").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    $$(".project-card[data-category]").forEach(card => {
      const show = filter === "all" || card.dataset.category.split(" ").includes(filter);
      card.style.display = show ? "" : "none";
    });
  });
});

const projectData = {
  career: {
    kicker: "PROJECT 01 · FULL STACK",
    title: "Career Compass",
    text: "A career guidance platform designed around personalized recommendations. The application uses REST APIs, rule-based filtering, and an interactive React dashboard.",
    stack: ["Java", "Spring Boot", "MongoDB", "React", "REST APIs"],
    highlight: "Focus: personalized suggestions + interactive data visualization."
  },
  inventory: {
    kicker: "PROJECT 02 · WEB APPLICATION",
    title: "Inventory Management System",
    text: "A CRUD-focused inventory application connecting Java Servlets/JSP with Oracle through JDBC, with session-based authentication and profile updates.",
    stack: ["Java", "Servlet", "JSP", "Oracle", "JDBC"],
    highlight: "Focus: database integration + authentication + reliable CRUD workflows."
  }
};
const modal = $("#projectModal");
const modalTitle = $("#modalTitle"), modalKicker = $("#modalKicker"), modalText = $("#modalText");
const modalStack = $("#modalStack"), modalHighlight = $("#modalHighlight");

$$(".project-open").forEach(btn => btn.addEventListener("click", () => {
  const p = projectData[btn.dataset.project];
  modalKicker.textContent = p.kicker;
  modalTitle.textContent = p.title;
  modalText.textContent = p.text;
  modalStack.innerHTML = p.stack.map(x => `<span>${x}</span>`).join("");
  modalHighlight.textContent = p.highlight;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}));
$$("[data-close]").forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", e => { if(e.key === "Escape") closeModal(); });
function closeModal(){ modal.classList.remove("open"); modal.setAttribute("aria-hidden","true"); }

document.addEventListener("mousemove", e => {
  const glow = $(".cursor-glow");
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

const canvas = $("#particles");
const ctx = canvas.getContext("2d");
let particles = [];
function resizeCanvas(){
  canvas.width = innerWidth * devicePixelRatio;
  canvas.height = innerHeight * devicePixelRatio;
  canvas.style.width = innerWidth + "px";
  canvas.style.height = innerHeight + "px";
  ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
}
function makeParticles(){
  particles = Array.from({length: Math.min(70, Math.floor(innerWidth/18))}, () => ({
    x: Math.random()*innerWidth, y: Math.random()*innerHeight,
    vx:(Math.random()-.5)*.18, vy:(Math.random()-.5)*.18, r:Math.random()*1.4+.3
  }));
}
function animate(){
  ctx.clearRect(0,0,innerWidth,innerHeight);
  particles.forEach((p,i)=>{
    p.x+=p.vx;p.y+=p.vy;
    if(p.x<0||p.x>innerWidth)p.vx*=-1;
    if(p.y<0||p.y>innerHeight)p.vy*=-1;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle="rgba(120,180,210,.45)";ctx.fill();
    for(let j=i+1;j<particles.length;j++){
      const q=particles[j], dx=p.x-q.x, dy=p.y-q.y, d=Math.hypot(dx,dy);
      if(d<115){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(100,170,220,${(1-d/115)*.10})`;ctx.stroke();}
    }
  });
  requestAnimationFrame(animate);
}
resizeCanvas(); makeParticles(); animate();
addEventListener("resize",()=>{resizeCanvas();makeParticles()});
