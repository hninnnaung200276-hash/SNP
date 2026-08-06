(() => {
  const products = window.NQ_PRODUCTS || [];
  const form = document.querySelector("#order-form");
  if (!form) return;
  const select = form.product,
    qty = form.quantity,
    img = document.querySelector("#summary-image"),
    cat = document.querySelector("#summary-category"),
    name = document.querySelector("#summary-name"),
    price = document.querySelector("#summary-price"),
    qout = document.querySelector("#summary-quantity"),
    total = document.querySelector("#summary-total"),
    status = form.querySelector(".form-status");
  const fmt = (n) => new Intl.NumberFormat("en-US").format(n) + " MMK";
  products.forEach((p) =>
    select.add(new Option(`${p.name} — ${fmt(p.price)}`, p.id)),
  );
  const requested = Number(new URLSearchParams(location.search).get("product"));
  if (products.some((p) => p.id === requested))
    select.value = String(requested);
  function update() {
    const p =
      products.find((x) => String(x.id) === select.value) || products[0];
    const q = Math.max(1, Number(qty.value) || 1);
    if (!p) return;
    img.src = p.image;
    img.alt = p.name;
    cat.textContent = p.category;
    name.textContent = p.name;
    price.textContent = fmt(p.price);
    qout.textContent = q;
    total.textContent = fmt(p.price * q);
  }
  select.addEventListener("change", update);
  qty.addEventListener("input", update);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      status.textContent = "Please complete all required fields correctly.";
      form.reportValidity();
      return;
    }
    status.textContent =
      "Order request prepared successfully.Thanks for purchasing.";
  });
  update();
})();
function showPaymentInfo() {

    const payment = document.querySelector('input[name="payment"]:checked').value;
    const info = document.getElementById("paymentInfo");

    info.style.display = "block";

    switch(payment){

        case "kpay":
            info.innerHTML = `
                <h3>KPay Payment</h3>
                <p><strong>Account Name:</strong>NoeQuar</p>
                <p><strong>Phone:</strong> 09-123456789</p>
                <p>Please transfer the amount and upload your payment screenshot after ordering.</p>
            `;
            break;

        case "wave":
            info.innerHTML = `
                <h3>Wave Pay</h3>
                <p><strong>Account Name:</strong> NoeQuar</p>
                <p><strong>Phone:</strong> 09-987654321</p>
                <p>Please transfer the payment and keep the transaction receipt.</p>
            `;
            break;

        case "aya":
            info.innerHTML = `
                <h3>AYA Pay</h3>
                <p><strong>Account Name:</strong> NoeQuar</p>
                <p><strong>Phone:</strong> 09-456789123</p>
                <p>Please complete your payment before confirming the order.</p>
            `;
            break;

        case "cod":
            info.innerHTML = `
                <h3>Cash on Delivery</h3>
                <p>You can pay in cash when your order arrives.</p>
                <p>Please make sure your shipping address and phone number are correct.</p>
            `;
            break;
    }
}