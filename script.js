const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const form = document.getElementById("form");
const errorMessage = document.getElementById("error-message");
const input = document.getElementById("email");
const accessForm = document.getElementById("access-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const inputValue = document.getElementById("email").value;
  const regexOutput = emailRegex.test(inputValue);

  if (regexOutput) {
    console.log("Email poprawny!");
    errorMessage.style.display = "none";
    if (window.innerWidth < 768) {
      input.style.border = "none";
    } else {
      form.style.border = "none";
    }
  } else {
    console.log("Email niepoprawny!");
    errorMessage.style.display = "block";
    if (window.innerWidth < 768) {
      input.style.border = "2px solid red";
      form.style.border = "none";
    } else {
      input.style.border = "none";
      form.style.border = "2px solid red";
    }
  }
});
