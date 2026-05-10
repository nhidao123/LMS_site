const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Tài khoản mẫu (demo)
    const correctUsername = "admin";
    const correctPassword = "123456";

    if (username === correctUsername && password === correctPassword) {
        message.innerHTML = "<div class='success'>Đăng nhập thành công!</div>";
    } else {
        message.innerHTML = "<div class='error'>Sai tên đăng nhập hoặc mật khẩu!</div>";
    }
});