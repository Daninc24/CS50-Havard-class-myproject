document.addEventListener("DOMContentLoaded", function () {
  document
    .querySelector(".contact-form")
    .addEventListener("submit", function (event) {
      alert("Thank you for contacting us! We will get back to you shortly.");
      event.preventDefault();
    });
});

