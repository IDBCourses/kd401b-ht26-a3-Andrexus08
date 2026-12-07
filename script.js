const link = document.querySelector("#palette");
const link2 = document.querySelector("#type");
const button = document.querySelector("#theme");
const button2 = document.querySelector("#reading");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");

button.addEventListener("click", function () {
  const dark = link.getAttribute("href") === "dark.css";
  link.setAttribute("href", dark ? "light.css" : "dark.css");

  if (dark) {
    button.textContent = "Dark mode";
  } else {
    button.textContent = "Light mode";
  }
});

button2.addEventListener("click", function () {
  const legible = link2.getAttribute("href") === "legible-type.css";
  link2.setAttribute("href", legible ? "type.css" : "legible-type.css");

  if (legible) {
    button2.textContent = "Reading mode";
  } else {
    button2.textContent = "Modern mode";
  }
});

nameInput.addEventListener("invalid", function () {
  if (nameInput.validity.valueMissing) {
    nameInput.setCustomValidity("Please only use letters");
  }
});

nameInput.addEventListener("input", function () {
  nameInput.setCustomValidity("");
});

emailInput.addEventListener("invalid", function () {
  if (emailInput.validity.valueMissing) {
    emailInput.setCustomValidity("Please enter a valid email address");
  }
});

emailInput.addEventListener("input", function () {
  emailInput.setCustomValidity("");
});
