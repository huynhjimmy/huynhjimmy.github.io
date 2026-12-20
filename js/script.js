// My Portfolio script
// Jimmy Huynh, Capstone Milestone 3
// Adds the contact form message, the contact modal, and a show/hide feature.

const modal = document.getElementById("contact-modal");
const openContact = document.getElementById("open-contact");
const closeContact = document.getElementById("close-contact");

if (modal && openContact) {
    openContact.addEventListener("click", function() {
        modal.showModal();
    });
}

if (modal && closeContact) {
    closeContact.addEventListener("click", function() {
        modal.close();
    });
}


const form = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");
const nameField = document.querySelector("#contact-name");

function submitForm(event) {
    event.preventDefault();

    let name = nameField.value.trim();

    form.reset();

    formMessage.textContent = `Thank you, ${name}, for your interest in connecting with me! This is a demonstration contact form, so your message has not been sent.`;
}

function clearMessage() {
    formMessage.textContent = "";
}

if (form && formMessage && nameField) {
    form.addEventListener("submit", submitForm);
    form.addEventListener("reset", clearMessage);
}

if (modal && formMessage) {
    modal.addEventListener("close", clearMessage);
}

const toggleButton = document.querySelector("#toggle-details");
const technicalDetails = document.querySelector("#technical-details");

function toggleDetails() {
    if (technicalDetails.hidden) {
        technicalDetails.hidden = false;
        toggleButton.textContent = "Hide Technical Details";
        toggleButton.setAttribute("aria-expanded", "true");
    }
    else {
        technicalDetails.hidden = true;
        toggleButton.textContent = "Show Technical Details";
        toggleButton.setAttribute("aria-expanded", "false");
    }
}

if (toggleButton && technicalDetails) {
    toggleButton.addEventListener("click", toggleDetails);
}

console.log("Script loaded.");