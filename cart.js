// =======================
// cart.js — VLAPON SHOP
// =======================

// Ambil data keranjang dari localStorage
export function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

// Simpan data ke localStorage
export function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Kosongkan seluruh keranjang
export function clearCart() {
  localStorage.removeItem("cart");
}

// Fungsi utama untuk menampilkan isi keranjang
function renderCart() {
  const cart = getCart();
  const container = document.getElementById("cart-items");
  const totalDisplay = document.getElementById("total-price");

  // Pastikan elemen target ditemukan
  if (!container || !totalDisplay) return;

  container.innerHTML = "";

  // Jika keranjang kosong
  if (cart.length === 0) {
    container.innerHTML = "<p>Keranjang kosong 🍃</p>";
    totalDisplay.textContent = "Rp 0";
    return;
  }

  // Tampilkan setiap produk dalam keranjang
  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <span>${item.name} — Rp ${item.price.toLocaleString()} × ${item.qty}</span>
      <button class="remove-btn" data-index="${index}">Hapus</button>
    `;
    container.appendChild(div);
  });

  // Hitung total harga
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  totalDisplay.textContent = "Rp " + total.toLocaleString();

  // Tambahkan event hapus item
  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const i = parseInt(btn.dataset.index);
      cart.splice(i, 1);
      saveCart(cart);
      renderCart(); // refresh tampilan
    });
  });
}

// Jalankan render setelah halaman dimuat
document.addEventListener("DOMContentLoaded", renderCart);
