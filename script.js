const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    message.style.color = "red";

    if (name === "" || email === "" || password === "" || confirmPassword === "") {
        message.textContent = "Помилка: усі поля повинні бути заповнені.";
        return;
    }

    if (!email.includes("@")) {
        message.textContent = "Помилка: email повинен містити символ @.";
        return;
    }

    if (password.length < 6) {
        message.textContent = "Помилка: пароль повинен містити не менше 6 символів.";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Помилка: паролі не співпадають.";
        return;
    }

    message.style.color = "green";
    message.textContent = "Реєстрація успішна!";
    form.reset();
});