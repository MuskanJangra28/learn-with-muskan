const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
document.getElementById("year").textContent = new Date().getFullYear();

/*
  BEFORE PUBLISHING:
  Replace the placeholder with the business WhatsApp number in international format,
  digits only. Example for an Indian number: 919876543210
*/
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

document.getElementById("enquiryForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const form = new FormData(this);
  const message = [
    "Hello! I would like to enquire about Learn with Muskan.",
    `Name: ${form.get("name")}`,
    `Class: ${form.get("class")}`,
    `Board: ${form.get("board")}`,
    `Subjects/support: ${form.get("subjects") || "Not specified"}`,
    `Additional details: ${form.get("message") || "None"}`
  ].join("\n");

  if (WHATSAPP_NUMBER.includes("X")) {
    document.getElementById("formHelp").textContent =
      "Thank you! The form is ready. Add the tutoring WhatsApp number in script.js to activate enquiry submission before publishing.";
    return;
  }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});