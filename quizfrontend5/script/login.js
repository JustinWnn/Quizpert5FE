const SigninButton = document.querySelector('#SigninButton');
const SignupButton = document.querySelector('#SignupButton');

SigninButton.addEventListener('click', () => {
    const email = document.querySelector('#email').value;
    const password = document.querySelector('#password').value;

    if (email === "") {
        alert("Please enter your email.");
    } else if (password === "") {
        alert("Please enter your password.");
    } else {
        alert("Login successful!");
        window.location.href = "home.html";
    }
});

SignupButton.addEventListener('click', () => {
    window.location.href = "Signup.html";
});