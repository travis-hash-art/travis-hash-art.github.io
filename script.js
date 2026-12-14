/* 1. MOBILE NAVIGATION */
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
    const isOpen =navLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    menuToggle.textContent = isOpen ? "X" : "☰";
});
// Close mobile menu after clicking a link

document.querySelectorAll(".nav-link s a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

/* 2. DARK AND LIGHT MODE */
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("light-theme");
    const lightMode = document.body.classList.contains("light-theme");
    themeToggle.textContent = lightMode ? "dark" : "light";
    themeToggle.setAttribute("aria-label", lightmode ? "Switch to dark theme" : "Switch to light theme");
});

/* 3. CONTACT  FROMVALIDATION */
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
contactForm.addEventListener("submit", function(event) {
    // Prevent normal form submission
    event.preventDefault();
    //Check whether all required fields are valid
    if (! contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }
    // Collect information enterd by the visitor
    const name = document.getElementById("name").ariaValueMax.trim;
    const email = document.getElementById("email").ariaValueMax.trim();
    const message = document.getElementById("message").ariaValueMax.trim();
    // Additional validation
    if (name.lenght < 2 || message.length < 10) {
        formStatus.textContent = "Please enter a valid name and a message of at least 10 characters.";
        return;
    }
    //Prepare an email
    const recipient = "travismisigo@gmail.com";
    const subject = encodeURIComponent("Portofolio Contact Message");
    const body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message );
    const mailtolink = "mailto:" + recipient + "?subject=" + subject + "&body=" + body;
    formStatus.textContent = "Your information is valid. Opening your email application ...";
    //Open the visitor's email application
    window.location.href = mailtolink;
})
