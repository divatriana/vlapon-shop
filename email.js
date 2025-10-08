(function(){
  emailjs.init("YOUR_PUBLIC_KEY"); // ganti dengan public key EmailJS kamu
})();

function sendOrderEmail(name, email, phone, cart, total) {
  const items = cart.map(c => `${c.name} (${c.qty} x Rp${c.price})`).join(", ");
  const data = {
    customer_name: name,
    customer_email: email,
    customer_phone: phone,
    order_items: items,
    order_total: total
  };
  emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", data)
    .then(() => console.log("Email terkirim"))
    .catch(err => console.error("Gagal kirim email", err));
}
