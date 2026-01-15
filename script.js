// Attendre que le contenu soit chargé
document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. FONCTIONNALITÉ : MENU BURGER (MOBILE) --- */
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            // Ajoute ou retire la classe 'active' pour afficher le menu
            navLinks.classList.toggle('active');
            
            // Animation optionnelle des barres du menu burger
            menuToggle.classList.toggle('is-active');
        });
    }


    /* --- 2. FONCTIONNALITÉ : VALIDATION DE FORMULAIRE --- */
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            const nom = document.getElementById('nom').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            let isValid = true;

            // Vérification simple
            if (nom === "" || email === "" || message === "") {
                alert("Veuillez remplir tous les champs obligatoires.");
                isValid = false;
            } 
            // Vérification de l'email via Regex
            else if (!/^\S+@\S+\.\S+$/.test(email)) {
                alert("Veuillez entrer une adresse email valide.");
                isValid = false;
            }

            if (!isValid) {
                e.preventDefault(); // Empêche l'envoi du formulaire si erreur
            } else {
                alert("Merci ! Votre message a été envoyé avec succès.");
            }
        });
    }

    /* --- 3. FONCTIONNALITÉ (IDÉE) : MODE SOMBRE --- */
    // Vous pouvez ajouter ici un bouton pour changer les couleurs du site
});
/* --- 3. FONCTIONNALITÉ : MODE SOMBRE --- */
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            // Bascule la classe dark-theme sur le body
            body.classList.toggle('dark-theme');

            // Change le texte du bouton selon le mode
            if (body.classList.contains('dark-theme')) {
                themeToggle.textContent = "☀️ Mode Clair";
            } else {
                themeToggle.textContent = "🌙 Mode Sombre";
            }
        });
    }