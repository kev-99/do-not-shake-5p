// One parcel, one surprise. The words live in index.html.
const $ = id => document.getElementById(id);
const room = $('room'), parcel = $('parcel'), wish = $('wish');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rand = (a, b) => a + Math.random() * (b - a);
const words = id => [...$(id).children].map(li => li.textContent);
let busy = false;

function reveal() {
  busy = false;
  parcel.classList.remove('opening');
  room.classList.add('unwrapped');
  scrollTo(0, 0);
  $('voucher').focus({ preventScroll: true });
  update();
  burst();
}

function burst() {
  if (calm) return;
  const colours = ['#e8344e', '#2b4bd8', '#1f8a5b', '#ff8a3d', '#ffffff'];
  for (let n = 0; n < 60; n++) {
    const bit = document.createElement('i');
    bit.className = 'bit';
    bit.style.setProperty('--x', rand(-60, 60) + 'vw');
    bit.style.setProperty('--y', rand(-60, 60) + 'vh');
    bit.style.setProperty('--r', rand(-700, 700) + 'deg');
    bit.style.setProperty('--t', rand(1.200, 2.600) + 's');
    bit.style.setProperty('--c', colours[n % 5]);
    bit.addEventListener('animationend', () => bit.remove());
    room.append(bit);
  }
}

parcel.addEventListener('click', () => {
  if (busy) return;
  busy = true;
  parcel.classList.add('opening');
  setTimeout(reveal, calm ? 0 : 820);
});

$('again').addEventListener('click', () => room.classList.remove('unwrapped'));

// her wish: kept only on her own phone, and passed to WhatsApp when she taps
function update() {
  wish.style.height = '92px';                              // grow by whole lines
  if (wish.scrollHeight > 92) wish.style.height = Math.ceil(wish.scrollHeight / 46) * 46 + 'px';
  const text = wish.value.trim();
  const message = text ? `Dad, I've decided! I'd like: ${text}` : "Dad, I'm still deciding!";
  $('tell').href = 'https://wa.me/?text=' + encodeURIComponent(message);
  try { localStorage.setItem('wish', wish.value); } catch { /* private browsing */ }
}
wish.addEventListener('input', update);
try { wish.value = localStorage.getItem('wish') || ''; } catch { /* private browsing */ }
update();

let pack = [];
$('idea').addEventListener('click', () => {
  if (!pack.length) pack = words('ideas').sort(() => Math.random() - .5);
  if (pack.length > 1 && pack.at(-1) === wish.value) pack.unshift(pack.pop());   // no repeats in a row
  wish.value = pack.pop();
  update();
});
