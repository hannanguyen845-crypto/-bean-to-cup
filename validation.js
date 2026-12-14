// Bean to Cup: client-side form validation.
const form = document.getElementById("contact-form");
const names = ["first-name", "last-name", "city"].map(id => document.getElementById(id));
const state = document.getElementById("state");
const email = document.getElementById("email");
const zip = document.getElementById("zip");
const status = document.getElementById("form-status");

function capitalize(field) {
    field.value = field.value.trim().replace(/(^|[\s-])\p{L}/gu, letter => letter.toUpperCase());
    field.setCustomValidity(field.value ? "" : "Please complete this field.");
}
function validateEmail() {
    email.value = email.value.trim();
    email.setCustomValidity(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value) ? "" : "Please enter a valid email address.");
}
function validateZip() {
    zip.value = zip.value.trim();
    zip.setCustomValidity(/^\d{5}(-\d{4})?$/.test(zip.value) ? "" : "Enter a 5-digit ZIP Code or ZIP+4.");
}
names.forEach(field => field.addEventListener("blur", () => capitalize(field)));
state.addEventListener("blur", () => { state.value = state.value.trim().toUpperCase(); });
email.addEventListener("blur", validateEmail);
zip.addEventListener("blur", validateZip);
[...names, email, zip].forEach(field => field.addEventListener("input", () => field.setCustomValidity("")));
// Validate all fields on submit, including native HTML constraints.
form.noValidate = true;
form.addEventListener("submit", event => {
    event.preventDefault();
    names.forEach(capitalize);
    state.value = state.value.trim().toUpperCase();
    validateEmail();
    validateZip();
    status.textContent = "";
    if (!form.reportValidity()) return;
    status.textContent = "Thank you, " + names[0].value + "! Your form has been successfully validated. No information has been sent or stored.";
});
form.addEventListener("input", () => { status.textContent = ""; });
form.addEventListener("reset", () => {
    [...names, email, zip].forEach(field => field.setCustomValidity(""));
    status.textContent = "";
});
