// common.js — utilitários: progresso, helpers, toasts
const STORAGE_KEY = 'soilGame_progress';

function readProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch (e) { return []; }
}
function saveProgress(progressArr) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progressArr));
}
function markStageComplete(index) {
  const p = readProgress();
  if (!p.includes(index)) p.push(index);
  saveProgress(p);
}
function isStageComplete(index) {
  return readProgress().includes(index);
}
function showToast(container, txt, timeout = 1800) {
  let t = container.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; container.appendChild(t); }
  t.textContent = txt;
  t.style.display = 'block';
  setTimeout(()=> t.style.display = 'none', timeout);
}
function updateProgressBar(elem, index) {
  const total = (window.slidesData && slidesData.length) || 30;
  const progressArr = readProgress();
  const pct = Math.round((progressArr.length / total) * 100);
  if (!elem) return;
  const fill = elem.querySelector('.progressFill');
  if (fill) fill.style.width = pct + '%';
  const label = elem.querySelector('.progressLabel');
  if (label) label.textContent = `${progressArr.length}/${total} etapas concluídas`;
}

// small helper to create hotspot element
function createHotspot({id,left,top,w,h,iconAlt,label}) {
  const el = document.createElement('div');
  el.className = 'hotspot';
  el.id = id;
  el.style.left = left;
  el.style.top = top;
  el.style.width = w;
  el.style.height = h;
  // use the same background image as <img> but for clarity put an <img> inside
  const img = document.createElement('img');
  img.src = 'https://chb.com.br/storage/blog/213557.jpg'; // your provided image
  img.alt = iconAlt || 'stage-bg-replaceable';
  img.style.width = '100%';
  img.style.height = '100%';
  img.style.objectFit = 'cover';
  img.style.borderRadius = '8px';
  img.style.opacity = '0.98';
  el.appendChild(img);

  if (label) {
    const lab = document.createElement('div');
    lab.className = 'label';
    lab.textContent = label;
    el.appendChild(lab);
  }
  return el;
}
