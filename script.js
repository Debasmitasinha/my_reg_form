const form = document.getElementById("regForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    if (name === "" || email === "" || password === "") {
        message.style.color = "yellow";
        message.textContent = "Please fill all fields!";
    } else {
        message.style.color = "lightgreen";
        message.textContent = "Registration Successful!";
        form.reset();
    }

    message.style.opacity = "1";

    // fade out after 3s
    setTimeout(() => {
        message.style.opacity = "0";
    }, 3000);
});
