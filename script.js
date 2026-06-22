/* ══════════════════════════════════════
   М-Арс — JavaScript
   ══════════════════════════════════════ */

// ─── Car makes → models map ───────────
const CAR_MODELS = {
  "Lada":         ["Granta", "Vesta", "Niva Travel", "Niva Legend", "Largus", "XRAY", "Другая модель"],
  "Toyota":       ["Camry", "Corolla", "Land Cruiser 200", "Land Cruiser 300", "Land Cruiser Prado", "RAV4", "Hilux", "Fortuner", "Yaris", "C-HR", "Другая модель"],
  "Kia":          ["Rio", "Sportage", "Ceed", "Sorento", "K5", "Seltos", "Carnival", "Stinger", "Другая модель"],
  "Hyundai":      ["Solaris", "Tucson", "Santa Fe", "Creta", "Elantra", "i30", "Palisade", "Другая модель"],
  "Volkswagen":   ["Polo", "Passat", "Tiguan", "Golf", "Touareg", "Jetta", "Другая модель"],
  "Mazda":        ["Mazda 3", "Mazda 6", "CX-5", "CX-30", "CX-9", "MX-5", "Другая модель"],
  "Nissan":       ["Almera", "X-Trail", "Qashqai", "Pathfinder", "Navara", "Murano", "Leaf", "Другая модель"],
  "Mitsubishi":   ["Outlander", "Pajero", "Pajero Sport", "ASX", "Eclipse Cross", "L200", "Другая модель"],
  "Subaru":       ["Forester", "Outback", "Impreza", "XV", "WRX", "Legacy", "BRZ", "Другая модель"],
  "BMW":          ["3 серия", "5 серия", "7 серия", "X3", "X5", "X6", "X7", "1 серия", "Другая модель"],
  "Mercedes-Benz":["C-класс", "E-класс", "S-класс", "GLA", "GLC", "GLE", "GLS", "CLA", "Другая модель"],
  "Audi":         ["A4", "A6", "A8", "Q3", "Q5", "Q7", "Q8", "TT", "Другая модель"],
  "Ford":         ["Focus", "Mustang", "Explorer", "Kuga", "EcoSport", "Ranger", "Другая модель"],
  "Renault":      ["Logan", "Sandero", "Duster", "Kaptur", "Arkana", "Koleos", "Другая модель"],
  "Honda":        ["Civic", "Accord", "CR-V", "HR-V", "Pilot", "Jazz", "Другая модель"],
  "Lexus":        ["RX", "NX", "ES", "LX", "GX", "IS", "UX", "Другая модель"],
  "Infiniti":     ["Q50", "Q60", "QX50", "QX60", "QX80", "Другая модель"],
  "Geely":        ["Atlas", "Atlas Pro", "Coolray", "Tugella", "Monjaro", "Другая модель"],
  "Haval":        ["F7", "F7x", "Jolion", "H6", "Dargo", "Другая модель"],
  "Chery":        ["Tiggo 4", "Tiggo 7", "Tiggo 8", "Arrizo 5", "Другая модель"],
};

// ─── DOM refs ─────────────────────────
const makeSelect       = document.getElementById('carMake');
const modelSelect      = document.getElementById('carModel');
const makeManualRow    = document.getElementById('makeManualRow');
const makeManualInput  = document.getElementById('carMakeManual');
const modelManualWrap  = document.getElementById('modelManualWrap');
const modelManualInput = document.getElementById('carModelManual');
const bookingForm      = document.getElementById('bookingForm');
const formSuccess      = document.getElementById('formSuccess');
const resetFormBtn     = document.getElementById('resetForm');
const burger           = document.getElementById('burger');
const navLinks         = document.getElementById('navLinks');

// ─── Burger menu ──────────────────────
burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  burger.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.classList.remove('active');
  });
});

// ─── Sticky header shadow ─────────────
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 10
    ? '0 2px 24px rgba(0,0,0,0.6)'
    : 'none';
}, { passive: true });

// ─── Make → Model cascade ─────────────
makeSelect.addEventListener('change', () => {
  const val = makeSelect.value;

  if (val === 'other') {
    makeManualRow.style.display = 'flex';
    makeManualInput.required = true;
    modelSelect.innerHTML = '<option value="">— Введите модель вручную —</option>';
    modelSelect.disabled = true;
    modelManualWrap.style.display = 'flex';
    modelManualInput.required = true;
    return;
  }

  makeManualRow.style.display = 'none';
  makeManualInput.required = false;
  makeManualInput.value = '';

  if (!val) {
    modelSelect.innerHTML = '<option value="">— Сначала выберите марку —</option>';
    modelSelect.disabled = true;
    modelManualWrap.style.display = 'none';
    modelManualInput.required = false;
    return;
  }

  const models = CAR_MODELS[val] || [];
  modelSelect.innerHTML = '<option value="">— Выберите модель —</option>' +
    models.map(m => `<option value="${m}">${m}</option>`).join('');
  modelSelect.disabled = false;
  modelManualWrap.style.display = 'none';
  modelManualInput.required = false;
  modelManualInput.value = '';
});

modelSelect.addEventListener('change', () => {
  if (modelSelect.value === 'Другая модель') {
    modelManualWrap.style.display = 'flex';
    modelManualInput.required = true;
  } else {
    modelManualWrap.style.display = 'none';
    modelManualInput.required = false;
    modelManualInput.value = '';
  }
});

// ─── Phone mask ───────────────────────
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', () => {
  let v = phoneInput.value.replace(/\D/g, '');
  if (v.startsWith('8')) v = '7' + v.slice(1);
  if (v.startsWith('7')) {
    phoneInput.value = '+7 (' + v.slice(1,4) +
      (v.length > 4 ? ') ' + v.slice(4,7) : (v.length > 1 ? ') ' : '')) +
      (v.length > 7 ? '-' + v.slice(7,9) : '') +
      (v.length > 9 ? '-' + v.slice(9,11) : '');
  } else if (v.length > 0) {
    phoneInput.value = '+' + v.slice(0, 11);
  }
});

// ─── Form validation ──────────────────
function setError(inputId, errId, msg) {
  const el = document.getElementById(inputId);
  const err = document.getElementById(errId);
  if (msg) {
    el.classList.add('invalid');
    err.textContent = msg;
  } else {
    el.classList.remove('invalid');
    err.textContent = '';
  }
  return !!msg;
}

function validateForm() {
  let hasError = false;

  // Name
  const name = document.getElementById('name').value.trim();
  if (setError('name', 'nameErr', name.length < 2 ? 'Введите имя (минимум 2 символа)' : '')) hasError = true;

  // Phone
  const phone = phoneInput.value.replace(/\D/g, '');
  if (setError('phone', 'phoneErr', phone.length < 11 ? 'Введите корректный номер телефона' : '')) hasError = true;

  // Email (optional but validate format if filled)
  const email = document.getElementById('email').value.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError('email', 'emailErr', 'Некорректный email');
    hasError = true;
  } else {
    setError('email', 'emailErr', '');
  }

  // Make
  const makeVal = makeSelect.value;
  if (setError('carMake', 'makeErr', !makeVal ? 'Выберите марку автомобиля' : '')) hasError = true;

  if (makeVal === 'other') {
    const mm = makeManualInput.value.trim();
    if (setError('carMakeManual', 'makeManualErr', mm.length < 2 ? 'Введите марку автомобиля' : '')) hasError = true;
  }

  // Model
  if (makeVal && makeVal !== 'other') {
    const modelVal = modelSelect.value;
    if (setError('carModel', 'modelErr', !modelVal ? 'Выберите модель автомобиля' : '')) hasError = true;
    if (modelVal === 'Другая модель') {
      const mm = modelManualInput.value.trim();
      if (setError('carModelManual', 'modelManualErr', mm.length < 1 ? 'Введите модель автомобиля' : '')) hasError = true;
    }
  }

  return !hasError;
}

// clear errors on input
['name','phone','email','carMake','carMakeManual','carModel','carModelManual'].forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('input', () => el.classList.remove('invalid'));
  el.addEventListener('change', () => el.classList.remove('invalid'));
});

// ─── Form submit ──────────────────────
bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validateForm()) return;

  // Stub — no real submission
  bookingForm.style.display = 'none';
  formSuccess.style.display = 'block';
  formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

resetFormBtn.addEventListener('click', () => {
  bookingForm.reset();
  makeManualRow.style.display = 'none';
  makeManualInput.required = false;
  modelSelect.innerHTML = '<option value="">— Сначала выберите марку —</option>';
  modelSelect.disabled = true;
  modelManualWrap.style.display = 'none';
  modelManualInput.required = false;
  document.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));
  document.querySelectorAll('.field-error').forEach(el => el.textContent = '');
  formSuccess.style.display = 'none';
  bookingForm.style.display = 'flex';
});

// ─── Scroll animations ────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // stagger cards in a grid
      const siblings = entry.target.parentElement.querySelectorAll('.fade-in');
      let delay = 0;
      siblings.forEach((sib, idx) => { if (sib === entry.target) delay = idx * 80; });
      setTimeout(() => entry.target.classList.add('visible'), Math.min(delay, 240));
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ─── Smooth anchor clicks ─────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 72;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
  });
});
