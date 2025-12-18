// Кнопка "Замовити зараз"
document.getElementById("order-now").addEventListener("click", function() {
    alert("Дякуємо за замовлення! Наш менеджер зв’яжеться з вами.");
});

// Кнопки "Замовити" для кожного товару
document.querySelectorAll(".order-btn").forEach(button => {
    button.addEventListener("click", () => {
        alert("Ваше замовлення прийнято! Ми скоро з вами зв’яжемось 🍔");
    });
});

// Форма контактів
document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Ваше повідомлення надіслано! Дякуємо ❤️");
    this.reset();
});

// Гамбургер-меню
function toggleMenu() {
    const nav = document.querySelector('header nav');
    nav.classList.toggle('open');
}
