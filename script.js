// ===== Brand Data for the Example Matrix =====
// Positions are percentages (x: 0=left/performative, 100=right/realism; y: 0=top/optimism, 100=bottom/cynicism)
const exampleBrands = [
  // Creativity + Actual Purpose (top-right)
  { name: 'Mozi', x: 68, y: 12, color: '#e11d48' },
  { name: 'Pinterest', x: 76, y: 12, color: '#e60023' },
  { name: 'House of Vans', x: 85, y: 12, color: '#000000' },
  { name: 'Liquid Death', x: 96, y: 10, color: '#000000' },
  { name: 'Chobani', x: 92, y: 28, color: '#1a3c34' },
  { name: 'Airbnb', x: 58, y: 30, color: '#ff5a5f' },
  { name: 'Nike Run', x: 60, y: 42, color: '#000000' },
  { name: 'Live Nation', x: 70, y: 42, color: '#d4380d' },
  { name: 'Etsy', x: 80, y: 42, color: '#f1641e' },
  { name: 'Audi', x: 92, y: 40, color: '#bb0a30' },
  { name: 'Intuit', x: 55, y: 14, color: '#365ebf' },

  // Creativity + 'Purpose' (top-left)
  { name: 'DoorDash', x: 30, y: 12, color: '#ff3008' },
  { name: 'Coca-Cola', x: 10, y: 40, color: '#d42b18' },
  { name: "McDonald's", x: 22, y: 40, color: '#ffc72c' },
  { name: 'Xbox', x: 35, y: 40, color: '#107c10' },

  // 'Purpose' for Profit (bottom-left)
  { name: 'Nivea', x: 32, y: 60, color: '#003876' },
  { name: 'Hinge', x: 42, y: 60, color: '#000000' },
  { name: 'Bud Light', x: 8, y: 72, color: '#004b8d' },
  { name: 'Starbucks', x: 22, y: 82, color: '#00704a' },

  // Profit as Purpose (bottom-right)
  { name: 'Meta', x: 62, y: 70, color: '#0668e1' },
  { name: 'Amazon', x: 62, y: 85, color: '#ff9900' },
];

// ===== Render Example Brands Matrix =====
function renderBrandsMatrix() {
  const matrix = document.getElementById('brandsMatrix');
  if (!matrix) return;

  exampleBrands.forEach(brand => {
    const dot = document.createElement('div');
    dot.className = 'brand-dot';
    dot.style.left = brand.x + '%';
    dot.style.top = brand.y + '%';

    const circle = document.createElement('div');
    circle.className = 'brand-dot-circle';
    circle.style.background = brand.color;
    circle.style.color = getContrastColor(brand.color);
    circle.style.borderColor = brand.color;
    circle.textContent = brand.name.substring(0, 2).toUpperCase();

    const label = document.createElement('div');
    label.className = 'brand-dot-label';
    label.textContent = brand.name;

    dot.appendChild(circle);
    dot.appendChild(label);
    matrix.appendChild(dot);
  });
}

// ===== Interactive Matrix Logic =====
let isPlacing = false;
let userBrands = [];

function initInteractive() {
  const input = document.getElementById('brandInput');
  const placeBtn = document.getElementById('placeBtn');
  const clearBtn = document.getElementById('clearBtn');
  const screenshotBtn = document.getElementById('screenshotBtn');
  const matrix = document.getElementById('interactiveMatrix');
  const hint = document.getElementById('placementHint');
  const readout = document.getElementById('readoutText');

  // Enable button when input has text
  input.addEventListener('input', () => {
    placeBtn.disabled = input.value.trim().length === 0;
  });

  // Enter key triggers place
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && input.value.trim()) {
      startPlacing();
    }
  });

  placeBtn.addEventListener('click', startPlacing);

  function startPlacing() {
    if (!input.value.trim()) return;
    isPlacing = true;
    matrix.classList.add('placing');
    hint.classList.remove('hidden');
    placeBtn.disabled = true;
  }

  // Click to place brand
  matrix.addEventListener('click', (e) => {
    if (!isPlacing) return;

    const rect = matrix.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // Clamp to matrix bounds
    const cx = Math.max(2, Math.min(98, x));
    const cy = Math.max(2, Math.min(98, y));

    const brandName = input.value.trim();
    const brandColor = document.getElementById('brandColor').value;

    const brand = { name: brandName, x: cx, y: cy, color: brandColor, id: Date.now() };
    userBrands.push(brand);
    renderUserBrand(brand, matrix);

    // Reset state
    isPlacing = false;
    matrix.classList.remove('placing');
    hint.classList.add('hidden');
    input.value = '';
    placeBtn.disabled = true;
    input.focus();
  });

  // Hover readout
  matrix.addEventListener('mousemove', (e) => {
    const rect = matrix.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    let quadrant = '';
    if (x < 0.5 && y < 0.5) quadrant = "Creativity + 'Purpose' (Performative & Optimistic)";
    else if (x >= 0.5 && y < 0.5) quadrant = 'Creativity + Actual Purpose (Realistic & Optimistic)';
    else if (x < 0.5 && y >= 0.5) quadrant = "'Purpose' for Profit (Performative & Cynical)";
    else quadrant = 'Profit as Purpose (Realistic & Cynical)';

    readout.textContent = quadrant;
  });

  matrix.addEventListener('mouseleave', () => {
    readout.textContent = 'Hover over the matrix to see quadrant info';
  });

  // Clear all
  clearBtn.addEventListener('click', () => {
    userBrands = [];
    matrix.querySelectorAll('.user-brand').forEach(el => el.remove());
  });

  // Screenshot
  screenshotBtn.addEventListener('click', downloadMatrix);
}

function renderUserBrand(brand, matrix) {
  const el = document.createElement('div');
  el.className = 'user-brand';
  el.style.left = brand.x + '%';
  el.style.top = brand.y + '%';
  el.dataset.id = brand.id;

  const dot = document.createElement('div');
  dot.className = 'user-brand-dot';
  dot.style.background = brand.color;
  dot.style.color = getContrastColor(brand.color);
  dot.textContent = brand.name.substring(0, 1).toUpperCase();

  const label = document.createElement('div');
  label.className = 'user-brand-label';
  label.textContent = brand.name;

  const remove = document.createElement('button');
  remove.className = 'user-brand-remove';
  remove.textContent = '\u00d7';
  remove.addEventListener('click', (e) => {
    e.stopPropagation();
    userBrands = userBrands.filter(b => b.id !== brand.id);
    el.remove();
  });

  el.appendChild(remove);
  el.appendChild(dot);
  el.appendChild(label);
  matrix.appendChild(el);

  // Drag functionality
  makeDraggable(el, matrix, brand);
}

function makeDraggable(el, matrix, brand) {
  let isDragging = false;
  let startX, startY;

  const onPointerDown = (e) => {
    if (e.target.classList.contains('user-brand-remove')) return;
    isDragging = true;
    el.style.zIndex = 20;
    e.preventDefault();
  };

  const onPointerMove = (e) => {
    if (!isDragging) return;
    const rect = matrix.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const cx = Math.max(2, Math.min(98, x));
    const cy = Math.max(2, Math.min(98, y));
    el.style.left = cx + '%';
    el.style.top = cy + '%';
    brand.x = cx;
    brand.y = cy;
  };

  const onPointerUp = () => {
    isDragging = false;
    el.style.zIndex = 5;
  };

  el.addEventListener('pointerdown', onPointerDown);
  document.addEventListener('pointermove', onPointerMove);
  document.addEventListener('pointerup', onPointerUp);
}

// ===== Download Matrix as Image =====
function downloadMatrix() {
  const matrix = document.getElementById('interactiveMatrix');
  const rect = matrix.getBoundingClientRect();
  const scale = 2; // retina
  const w = 800;
  const h = 800;

  const canvas = document.createElement('canvas');
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);

  // Background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);

  // Quadrant backgrounds
  const colors = [
    { x: 0, y: 0, color: '#fef2f2' },    // TL
    { x: w/2, y: 0, color: '#eff6ff' },   // TR
    { x: 0, y: h/2, color: '#fefce8' },   // BL
    { x: w/2, y: h/2, color: '#f0fdf4' }, // BR
  ];

  colors.forEach(q => {
    ctx.fillStyle = q.color;
    ctx.fillRect(q.x, q.y, w/2, h/2);
  });

  // Axis lines
  ctx.strokeStyle = '#1a1a2e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, h/2);
  ctx.lineTo(w, h/2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(w/2, 0);
  ctx.lineTo(w/2, h);
  ctx.stroke();

  // Axis labels
  ctx.fillStyle = '#1a1a2e';
  ctx.font = '700 12px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('OPTIMISM', w/2, 20);
  ctx.fillText('CYNICISM', w/2, h - 10);

  ctx.save();
  ctx.translate(16, h/2);
  ctx.rotate(-Math.PI/2);
  ctx.fillText('PERFORMATIVE', 0, 0);
  ctx.restore();

  ctx.save();
  ctx.translate(w - 16, h/2);
  ctx.rotate(Math.PI/2);
  ctx.fillText('REALISM', 0, 0);
  ctx.restore();

  // Quadrant labels
  ctx.globalAlpha = 0.25;
  ctx.font = '800 14px Inter, sans-serif';
  ctx.fillStyle = '#dc2626';
  ctx.fillText("CREATIVITY +", w*0.25, h*0.33);
  ctx.fillText("'PURPOSE'", w*0.25, h*0.33 + 18);
  ctx.fillStyle = '#1e3a8a';
  ctx.fillText("CREATIVITY +", w*0.75, h*0.33);
  ctx.fillText("ACTUAL PURPOSE", w*0.75, h*0.33 + 18);
  ctx.fillStyle = '#ca8a04';
  ctx.fillText("'PURPOSE'", w*0.25, h*0.65);
  ctx.fillText("FOR PROFIT", w*0.25, h*0.65 + 18);
  ctx.fillStyle = '#16a34a';
  ctx.fillText("PROFIT AS", w*0.75, h*0.65);
  ctx.fillText("PURPOSE", w*0.75, h*0.65 + 18);
  ctx.globalAlpha = 1;

  // Draw user brands
  userBrands.forEach(brand => {
    const bx = (brand.x / 100) * w;
    const by = (brand.y / 100) * h;

    // Circle
    ctx.beginPath();
    ctx.arc(bx, by, 22, 0, Math.PI * 2);
    ctx.fillStyle = brand.color;
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Letter
    ctx.fillStyle = getContrastColor(brand.color);
    ctx.font = '800 16px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(brand.name[0].toUpperCase(), bx, by);

    // Label
    ctx.textBaseline = 'top';
    ctx.font = '600 11px Inter, sans-serif';
    const labelWidth = ctx.measureText(brand.name).width + 12;
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.beginPath();
    ctx.roundRect(bx - labelWidth/2, by + 26, labelWidth, 18, 4);
    ctx.fill();
    ctx.fillStyle = '#1a1a2e';
    ctx.fillText(brand.name, bx, by + 28);
  });

  // Title
  ctx.textBaseline = 'top';
  ctx.font = '900 18px Inter, sans-serif';
  ctx.fillStyle = '#1e3a8a';
  ctx.textAlign = 'left';

  // Download
  const link = document.createElement('a');
  link.download = 'realist-optimism-matrix.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

// ===== Utility =====
function getContrastColor(hex) {
  const r = parseInt(hex.slice(1,3), 16);
  const g = parseInt(hex.slice(3,5), 16);
  const b = parseInt(hex.slice(5,7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#000000' : '#ffffff';
}

// ===== Smooth Scroll for Nav =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  renderBrandsMatrix();
  initInteractive();
});
