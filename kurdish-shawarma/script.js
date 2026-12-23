const dialog = document.querySelector(".order-dialog");
const productSelect = document.querySelector("#product");
const result = document.querySelector("#order-result");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-nav");

function openOrder(product) {
  if (product) {
    const option = [...productSelect.options].find(item => item.value.startsWith(product));
    if (option) productSelect.value = option.value;
  }
  result.textContent = "";
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

document.querySelectorAll(".js-order").forEach(button => {
  button.addEventListener("click", () => openOrder(button.dataset.product));
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

document.querySelector("#order-form").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const phone = String(data.get("phone")).trim();
  if (!phone) return;
  result.textContent = `Обрано: ${data.get("product")}; кількість: ${data.get("quantity")}. Контакт: ${phone}. Це демо — замовлення ще не надіслано.`;
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Відкрити меню" : "Закрити меню");
  nav.classList.toggle("open", !isOpen);
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Відкрити меню");
}));
document.querySelector("#year").textContent = new Date().getFullYear();
