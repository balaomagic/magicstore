const pieces = [
  {
    id: 1,
    name: "Camisa Listrada Bluesteel",
    cat: "Camisas",
    price: "R$ 20,00",
    desc: "Camisa de manga curta com listras finas, modelagem relaxed, gola aberta e bolso frontal com botões de madrepérola escura. Peça de brechó, item único em estoque.",
    comp: "<strong>Comprimento:</strong> 70 cm.<br><strong>Largura (parte da frente):</strong> 54 cm.<br><strong>Marca:</strong> Bluesteel Relaxed.<br><strong>Disponibilidade:</strong> peça usada, única no estoque.",
    sizes: [{l:"P",ok:true}],
    photos: ["assets/camisa-listrada-01.jpeg","assets/camisa-listrada-02.jpeg","assets/camisa-listrada-03.jpeg","assets/camisa-listrada-04.jpeg","assets/camisa-listrada-05.jpeg"]
  },
  {
    id: 2,
    name: "Camisa Camarões 2006 Original",
    cat: "Camisas",
    price: "R$ 65,00",
    desc: "Seleção de Camarões (conhecidos como os Leões Indomáveis), fabricada pela Puma, modelo clássico dos anos 2000, famoso na Copa do Mundo de 2006 e Copas das Nações Africanas da época).",
    comp: "",
    sizes: [{l:"",ok:false},{l:"",ok:false},{l:"",ok:false},{l:"GG",ok:true}],
    photos: ["assets/camisa-camaroes-01.jpeg","assets/camisa-camaroes-02.jpeg","assets/camisa-camaroes-03.jpeg","assets/camisa-camaroes-04.jpeg"]
  },
  {
    id: 3,
    name: "Camisa Lacoste",
    cat: "Camisas",
    price: "R$ 15,00",
    desc: "Linhas horizontais brancas em estilo gráfico/ondulado que se cruzam na altura do peito e da cintura",
    comp: "",
    sizes: [{l:"P",ok:true},{l:"",ok:false},{l:"",ok:false},{l:"",ok:false}],
    photos: ["assets/camisa-lacoste-01.jpeg","assets/camisa-lacoste-02.jpeg"]
  },
  {
    id: 4,
    name: "Camisa Chaos",
    cat: "Camisas",
    price: "R$ 16,00",
    desc: "Camisa C&A Chaos Verde.",
    comp: " ",
    sizes: [{l:"",ok:false},{l:"",ok:false},{l:"G",ok:true},{l:"",ok:false}],
    photos: ["assets/camisa-chaos-01.jpeg","assets/camisa-chaos-02.jpeg","assets/camisa-chaos-03.jpeg"]
  },
  {
    id: 5,
    name: "Camisa de Botão Forever 21",
    cat: "Camisas",
    price: "R$ 30,00",
    desc: "Estampa em efeito nuvem misturando tons de azul e branco.",
    comp: "",
    sizes: [{l:"",ok:false},{l:"",ok:false},{l:"G",ok:true},{l:"",ok:false}],
    photos: ["assets/camisa-nuvem-01.jpeg","assets/camisa-nuvem-02.jpeg","assets/camisa-nuvem-03.jpeg","assets/camisa-nuvem-04.jpeg"]
  },
  {
    id: 6,
    name: "Saia NOVA Jeans",
    cat: "Saias",
    price: "R$ 35,00",
    desc: "Mini saia jeans no tom preto estonado, com modelagem cargo e bolsos utilitários nas laterais, nunca usada.",
    comp: "",
    sizes: [{l:"40",ok:true}],
    photos: ["assets/saia-01.jpeg","assets/saia-02.jpeg","assets/saia-03.jpeg", "assets/saia-04.jpeg", "assets/saia-05.jpeg"]
  },
    {
     id: 7,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Camisa DONTCARE",
     price: "R$ 25,00",
     desc: "Camiseta de manga curta na cor amarela",
     comp: "",
     sizes: [{l:"",ok:false}, {l:"M",ok:true}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-dontcare-01.jpeg","assets/camisa-dontcare-02.jpeg","assets/camisa-dontcare-03.jpeg","assets/camisa-dontcare-04.jpeg"]  // fotos na pasta assets/
   },
     {
     id: 8,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Camisa Random",
     price: "R$ 15,00",
     desc: "",
     comp: "",
     sizes: [{l:"XL",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-random-01.jpeg","assets/camisa-random-02.jpeg","assets/camisa-random-03.jpeg"]  // fotos na pasta assets/
   },
     {
     id: 9,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Camisa ZACARD",
     price: "R$ 15,00",
     desc: "",
     comp: "",
     sizes: [{l:"P",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-branca-01.jpeg","assets/camisa-branca-02.jpeg","assets/camisa-branca-03.jpeg"]  // fotos na pasta assets/
   },
     {
     id: 10,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Camisa Polo Ralph Laren Original",
     price: "R$ 20,00",
     desc: "",
     comp: "",
     sizes: [{l:"GG",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-polo-01.jpeg","assets/camisa-polo-02.jpeg","assets/camisa-polo-03.jpeg","assets/camisa-polo-04.jpeg"]  // fotos na pasta assets/
   },
    {
     id: 11,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Camiseta HIS",
     price: "R$ 25,00",
     desc: "",
     comp: "",
     sizes: [{l:"P",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-his-01.jpeg","assets/camisa-his-02.jpeg","assets/camisa-his-03.jpeg","assets/camisa-his-04.jpeg"]  // fotos na pasta assets/
   },
   {
     id: 12,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Camiseta POOL Riachuelo",
     price: "R$ 25,00",
     desc: "",
     comp: "",
     sizes: [{l:"PP",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-pool-01.jpeg","assets/camisa-pool-02.jpeg","assets/camisa-pool-03.jpeg"]  // fotos na pasta assets/
   },
   {
     id: 13,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Mini Blusa Overcome Original",
     price: "R$ 20,00",
     desc: "",
     comp: "",
     sizes: [{l:"P",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-overcome-01.jpeg","assets/camisa-overcome-02.jpeg","assets/camisa-overcome-03.jpeg"]  // fotos na pasta assets/
   },
   {
     id: 14,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Camisa MINDSUP",
     price: "R$ 20,00",
     desc: "",
     comp: "",
     sizes: [{l:"G",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-mindsup-01.jpeg","assets/camisa-mindsup-02.jpeg","assets/camisa-mindsup-03.jpeg","assets/camisa-mindsup-04.jpeg"]  // fotos na pasta assets/
   },
   {
     id: 15,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Mini Blusa POOL Riachuelo ",
     price: "R$ 25,00",
     desc: "",
     comp: "",
     sizes: [{l:"P",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-ny-01.jpeg","assets/camisa-ny-02.jpeg","assets/camisa-ny-03.jpeg"]  // fotos na pasta assets/
   },
    {
     id: 16,                         // número único, sempre +1 do último
     cat: "Cropped",                // categoria (aparece na tag da foto)
     name: "Cropped BLUESTEEL Rosa",
     price: "R$ 15,00",
     desc: "",
     comp: "",
     sizes: [{l:"PP",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-rosa-01.jpeg","assets/camisa-rosa-02.jpeg"]  // fotos na pasta assets/
   },
    {
     id: 17,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Mini Blusa C&A Miss Fifteen",
     price: "R$ 20,00",
     desc: "",
     comp: "",
     sizes: [{l:"TAMANHO 10",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-zebra-01.jpeg","assets/camisa-zebra-02.jpeg","assets/camisa-zebra-03.jpeg"]  // fotos na pasta assets/
   },
    {
     id: 18,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Blusa Claudia Rabelo",
     price: "R$ 35,00",
     desc: "",
     comp: "",
     sizes: [{l:"M",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-claudia-01.jpeg","assets/camisa-claudia-02.jpeg","assets/camisa-claudia-03.jpeg"]  // fotos na pasta assets/
   },
    {
     id: 19,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Camiseta Bleed American",
     price: "R$ 20,00",
     desc: "",
     comp: "",
     sizes: [{l:"G",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-bleed-01.jpeg","assets/camisa-bleed-02.jpeg"]  // fotos na pasta assets/
   },
   {
     id: 20,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Camisa Brasil",
     price: "R$ 40,00",
     desc: "",
     comp: "",
     sizes: [{l:"G",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-brasil-01.jpeg","assets/camisa-brasil-02.jpeg","assets/camisa-brasil-03.jpeg"]  // fotos na pasta assets/
   },
   {
     id: 21,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Camisa Nike",
     price: "R$ 20,00",
     desc: "",
     comp: "",
     sizes: [{l:"G",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-nike-01.jpeg","assets/camisa-nike-02.jpeg","assets/camisa-nike-03.jpeg"]  // fotos na pasta assets/
   },
   {
     id: 22,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Camisa POOL Black",
     price: "R$ 12,00",
     desc: "",
     comp: "",
     sizes: [{l:"GG",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-black-01.jpeg","assets/camisa-black-02.jpeg","assets/camisa-black-03.jpeg"]  // fotos na pasta assets/
   },
     {
     id: 23,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Camisa Random B&W",
     price: "R$ 8,00",
     desc: "",
     comp: "",
     sizes: [{l:"GG",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-random-pb-01.jpeg","assets/camisa-random-pb-02.jpeg","assets/camisa-random-pb-03.jpeg"]  // fotos na pasta assets/
   },
   {
     id: 24,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Regata Cinza",
     price: "R$ 15,00",
     desc: "",
     comp: "",
     sizes: [{l:"G",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-regata-01.jpeg","assets/camisa-regata-02.jpeg","assets/camisa-regata-03.jpeg"]  // fotos na pasta assets/
   },
   {
     id: 25,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Blusa De Frio DUDALINA",
     price: "R$ 25,00",
     desc: "",
     comp: "",
     sizes: [{l:"M",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/camisa-dudalina-01.jpeg","assets/camisa-dudalina-02.jpeg","assets/camisa-dudalina-03.jpeg"]  // fotos na pasta assets/
   },
    {
     id: 26,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Cropped De Brilho SHEIN",
     price: "R$ 25,00",
     desc: "",
     comp: "",
     sizes: [{l:"M",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/cropped-shein-01.jpeg","assets/cropped-shein-02.jpeg"]  // fotos na pasta assets/
   },
   {
     id: 27,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Cropped Marisa",
     price: "R$ 8,00",
     desc: "",
     comp: "",
     sizes: [{l:"TAMANHO 40",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/cropped-marisa-01.jpeg","assets/cropped-marisa-02.jpeg"]  // fotos na pasta assets/
   },
    {
     id: 28,                         // número único, sempre +1 do último
     cat: "Camisas",                // categoria (aparece na tag da foto)
     name: "Saia Fashion Jeans",
     price: "R$ 35,00",
     desc: "",
     comp: "",
     sizes: [{l:"TAMANHO 36",ok:true}, {l:"",ok:false}],  // ok:true = disponível, ok:false = esgotado
     photos: ["assets/saia-fashion-01.jpeg","assets/saia-fashion-02.jpeg","assets/saia-fashion-03.jpeg"]  // fotos na pasta assets/
   },
];

function imgUrl(seed){
  if (typeof seed === "string") return seed;
  return "https://picsum.photos/id/" + seed + "/900/1125";
}

const grid = document.getElementById('grid');
pieces.forEach((p, i) => {
  const btn = document.createElement('button');
  btn.className = 'piece reveal';
  btn.style.transitionDelay = (i * 60) + 'ms';
  btn.innerHTML = `
    <div class="piece-photo">
      <span class="piece-tag">${p.cat}</span>
      <img src="${imgUrl(p.photos[0])}" alt="${p.name}" loading="lazy">
    </div>
    <div class="piece-name">${p.name}</div>
    <div class="piece-meta"><span>${p.price}</span><span>${p.photos.length} fotos</span></div>
  `;
  btn.addEventListener('click', () => openDetail(p));
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    btn.style.transform = `translateY(-4px) rotateX(${(-py*6).toFixed(2)}deg) rotateY(${(px*6).toFixed(2)}deg)`;
  });
  btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  grid.appendChild(btn);
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

function ripple(el, event){
  const r = el.getBoundingClientRect();
  const size = Math.max(r.width, r.height) * 1.4;
  const span = document.createElement('span');
  span.className = 'ripple';
  const x = (event.clientX ?? r.left + r.width/2) - r.left - size/2;
  const y = (event.clientY ?? r.top + r.height/2) - r.top - size/2;
  span.style.width = span.style.height = size + 'px';
  span.style.left = x + 'px';
  span.style.top = y + 'px';
  el.appendChild(span);
  span.addEventListener('animationend', () => span.remove());
}

const overlay = document.getElementById('overlay');
const track = document.getElementById('track');
const dotsWrap = document.getElementById('dots');
const photoCounter = document.getElementById('photoCounter');
const infoCat = document.getElementById('infoCat');
const infoName = document.getElementById('infoName');
const infoPrice = document.getElementById('infoPrice');
const infoDesc = document.getElementById('infoDesc');
const infoComp = document.getElementById('infoComp');
const tapeWrap = document.getElementById('tape');
const sizeNote = document.getElementById('sizeNote');
const ctaBtn = document.getElementById('ctaBtn');

let current = null;
let idx = 0;
let dragStartX = 0;
let dragging = false;
let dragDelta = 0;
let selectedSize = null;

const INSTAGRAM_USER = "balaoomagic";
const INSTAGRAM_DM_URL = "https://ig.me/m/" + INSTAGRAM_USER;

function openDetail(p){
  current = p;
  idx = 0;
  infoCat.textContent = p.cat;
  infoName.textContent = p.name;
  infoPrice.textContent = p.price;
  infoDesc.textContent = p.desc;
  infoComp.innerHTML = p.comp;

  track.innerHTML = p.photos.map(seed => `<img src="${imgUrl(seed)}" alt="${p.name}">`).join('');
  dotsWrap.innerHTML = p.photos.map((_, i) => `<button data-i="${i}" aria-label="Foto ${i+1}"></button>`).join('');

  tapeWrap.innerHTML = p.sizes.map(s => `
    <div class="tape-size ${s.ok ? '' : 'out'}" data-size="${s.l}">
      <span class="tick"></span>${s.l}
    </div>
  `).join('');

  tapeWrap.querySelectorAll('.tape-size').forEach(el => {
    el.addEventListener('click', (e) => {
      ripple(el, e);
      if (el.classList.contains('out')) {
        sizeNote.textContent = "Tamanho " + el.dataset.size + " esgotado no momento.";
        return;
      }
      tapeWrap.querySelectorAll('.tape-size').forEach(o => o.classList.remove('selected'));
      el.classList.add('selected');
      selectedSize = el.dataset.size;
      sizeNote.textContent = "Tamanho " + selectedSize + " selecionado.";
      ctaBtn.disabled = false;
      ctaBtn.textContent = "Chamar no Instagram";
    });
  });
  selectedSize = null;
  ctaBtn.disabled = true;
  ctaBtn.textContent = "Selecione um tamanho";
  sizeNote.textContent = "Escolha um tamanho para continuar.";

  updateGallery(false);
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDetail(){
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function updateGallery(animate){
  const n = current.photos.length;
  track.style.transition = animate ? '' : 'none';
  track.style.transform = `translateX(-${idx * 100}%)`;
  if (!animate) requestAnimationFrame(() => track.style.transition = '');
  photoCounter.textContent = String(idx+1).padStart(2,'0') + " / " + String(n).padStart(2,'0');
  dotsWrap.querySelectorAll('button').forEach((d,i) => d.classList.toggle('active', i === idx));
}

function goTo(i){
  const n = current.photos.length;
  idx = (i + n) % n;
  updateGallery(true);
}

document.getElementById('prevBtn').addEventListener('click', () => goTo(idx-1));
document.getElementById('nextBtn').addEventListener('click', () => goTo(idx+1));
document.getElementById('closeBtn').addEventListener('click', closeDetail);
overlay.addEventListener('click', e => { if (e.target === overlay) closeDetail(); });
document.addEventListener('keydown', e => {
  if (!overlay.classList.contains('open')) return;
  if (e.key === 'Escape') closeDetail();
  if (e.key === 'ArrowRight') goTo(idx+1);
  if (e.key === 'ArrowLeft') goTo(idx-1);
});
dotsWrap.addEventListener('click', e => {
  const btn = e.target.closest('button[data-i]');
  if (btn) goTo(parseInt(btn.dataset.i));
});

function startDrag(x){
  dragging = true;
  dragStartX = x;
  dragDelta = 0;
  track.classList.add('dragging');
}
function moveDrag(x){
  if (!dragging) return;
  dragDelta = x - dragStartX;
  const w = track.clientWidth;
  track.style.transform = `translateX(calc(-${idx*100}% + ${dragDelta}px))`;
}
function endDrag(){
  if (!dragging) return;
  dragging = false;
  track.classList.remove('dragging');
  const w = track.clientWidth;
  if (Math.abs(dragDelta) > w * 0.18) {
    goTo(idx + (dragDelta < 0 ? 1 : -1));
  } else {
    updateGallery(true);
  }
}

track.addEventListener('mousedown', e => startDrag(e.clientX));
window.addEventListener('mousemove', e => moveDrag(e.clientX));
window.addEventListener('mouseup', endDrag);

track.addEventListener('touchstart', e => startDrag(e.touches[0].clientX), {passive:true});
track.addEventListener('touchmove', e => moveDrag(e.touches[0].clientX), {passive:true});
track.addEventListener('touchend', endDrag);

document.getElementById('sizeGuideLink').addEventListener('click', () => {
  alert("Guia de medidas: P (36-38) · M (40-42) · G (44-46) · GG (48-50).");
});

ctaBtn.addEventListener('click', (e) => {
  if (ctaBtn.disabled || !current) return;
  ripple(ctaBtn, e);

  const message = `Oi! Vim pelo site e quero esta peça: "${current.name}" (tamanho ${selectedSize}) — ${current.price}`;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(message).catch(() => {});
  }

  sizeNote.textContent = "Mensagem copiada! Abrindo o Instagram — é só colar na conversa.";
  window.open(INSTAGRAM_DM_URL, '_blank', 'noopener,noreferrer');
});

document.querySelectorAll('.hero .reveal, .catalog-head.reveal').forEach((el, i) => {
  setTimeout(() => el.classList.add('in'), 120 + i * 140);
});

/* Scroll-driven interactivity removed per request (was causing a visual gap under the sticky header) */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const brandLogo = document.getElementById('brandLogo');

if (brandLogo) {
  brandLogo.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

/* 3D cursor-driven parallax in the hero: tilts the text block, shifts the
   sparkle + blob layers at different depths, and moves a soft spotlight glow.
   Only runs on devices with a real cursor (not touch) and respects reduced-motion. */
const hasHoverCursor = window.matchMedia('(hover:hover) and (pointer:fine)').matches;

if (hasHoverCursor && !prefersReducedMotion) {
  const heroEl = document.getElementById('heroSection');
  const heroContentEl = document.getElementById('heroContent');
  const heroSparklesEl = document.getElementById('heroSparkles');
  const heroSpotlightEl = document.getElementById('heroSpotlight');
  const blobsEl = document.querySelector('.blobs');

  if (heroEl) {
    let raf = null;
    heroEl.addEventListener('mousemove', (e) => {
      const r = heroEl.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 2 - 1;
      const y = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        if (heroContentEl) heroContentEl.style.transform = `rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
        if (heroSparklesEl) heroSparklesEl.style.transform = `translate3d(${(x * 20).toFixed(1)}px, ${(y * 16).toFixed(1)}px, 0)`;
        if (blobsEl) blobsEl.style.transform = `translate3d(${(x * -22).toFixed(1)}px, ${(y * -16).toFixed(1)}px, 0)`;
        if (heroSpotlightEl) {
          heroSpotlightEl.style.setProperty('--sx', (((x + 1) / 2) * 100).toFixed(1) + '%');
          heroSpotlightEl.style.setProperty('--sy', (((y + 1) / 2) * 100).toFixed(1) + '%');
        }
        raf = null;
      });
    });
    heroEl.addEventListener('mouseleave', () => {
      if (heroContentEl) heroContentEl.style.transform = '';
      if (heroSparklesEl) heroSparklesEl.style.transform = '';
      if (blobsEl) blobsEl.style.transform = '';
    });
  }

  /* Magnetic hover: badges and the Instagram button gently pull toward the cursor */
  function magnetic(el, strength) {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const mx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
      const my = (e.clientY - r.top - r.height / 2) / (r.height / 2);
      el.style.transform = `translate(${(mx * strength).toFixed(1)}px, ${(my * strength - 3).toFixed(1)}px) scale(1.05)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  }
  document.querySelectorAll('.hero-badge').forEach(el => magnetic(el, 22));
  const igBtn = document.querySelector('.ig-btn');
  if (igBtn) magnetic(igBtn, 20);
}
