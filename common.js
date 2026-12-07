const BASE = window.BASE || '';
const rupiah = n => 'Rp ' + Number(n).toLocaleString('id-ID');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const STATUS = { menunggu_pembayaran:'Menunggu pembayaran', dikemas:'Dikemas', dikirim:'Dikirim', selesai:'Selesai', batal:'Batal' };

const cart = {
  get() { return JSON.parse(localStorage.getItem('ecaglow_cart') || '[]'); },
  set(c) { localStorage.setItem('ecaglow_cart', JSON.stringify(c)); },
  add(p) {
    const c = this.get(), i = c.find(x => x.id === p.id);
    if (i) { if (i.qty < p.stok) i.qty++; } else c.push({ id: p.id, nama: p.nama_produk, harga: p.harga, stok: p.stok, qty: 1 });
    this.set(c);
  },
  count() { return this.get().reduce((a, b) => a + b.qty, 0); },
  clear() { localStorage.removeItem('ecaglow_cart'); }
};

async function getProfile() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return null;
  const { data } = await sb.from('profiles').select('*').eq('id', session.user.id).single();
  return data ? { ...data, email: session.user.email } : null;
}

// role kosong = harus login; 'admin' = khusus admin
async function guard(role) {
  const p = await getProfile();
  if (!p) { location.href = BASE + 'login.html'; return null; }
  if (role && p.role !== role) { location.href = BASE + 'index.html'; return null; }
  return p;
}

function renderNav(p) {
  const el = document.getElementById('nav');
  const links = p?.role === 'admin'
    ? `<a href="${BASE}admin/index.html">Dashboard</a><a href="${BASE}admin/produk.html">Produk</a><a href="${BASE}admin/pesanan.html">Pesanan</a>`
    : `<a href="${BASE}index.html">Katalog</a><a href="${BASE}keranjang.html">Keranjang (${cart.count()})</a><a href="${BASE}pesanan.html">Pesanan saya</a>`;
  const auth = p ? `<a href="#" id="logout">Keluar</a>` : `<a href="${BASE}login.html">Masuk</a>`;
  el.innerHTML = `<a class="brand" href="${BASE}index.html">Eca Glow</a><nav>${links}${auth}</nav>`;
  document.getElementById('logout')?.addEventListener('click', async e => {
    e.preventDefault(); await sb.auth.signOut(); location.href = BASE + 'login.html';
  });
}
function toast(msg, err) {
  const t = document.createElement('div'); t.className = 'toast' + (err ? ' err' : ''); t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), 3200);
}
