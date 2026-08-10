const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#navLinks");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", open);
  });
}

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.addEventListener("DOMContentLoaded", function () {

  const whatsappButton =
    document.getElementById("whatsappButton");

  const messengerNotice =
    document.getElementById("messengerNotice");

  if (!whatsappButton || !messengerNotice) {
    return;
  }

  const userAgent =
    navigator.userAgent || "";

  const isMessenger =
    userAgent.includes("FBAN") ||
    userAgent.includes("FBAV") ||
    userAgent.includes("FB_IAB") ||
    userAgent.includes("FB4A") ||
    userAgent.includes("Messenger");

  if (isMessenger) {
    messengerNotice.hidden = false;
  }

});
