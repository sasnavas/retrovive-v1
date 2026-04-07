/* ==========================================================================
   RetroRevive – validation.js
   Two responsibilities:
     1. Hamburger menu toggle — runs on every page.
     2. Contact form validation — runs only on contact.html (client-side only).
   ========================================================================== */

/* ---- HAMBURGER MENU TOGGLE ----
   The null check is needed because this script loads on every page,
   and the toggle/nav only exist on pages that have a header.
   .toggle() adds the class if it's missing, removes it if it's there. */
const menuToggle = document.getElementById('mobile-menu');
const navMenu    = document.getElementById('nav-menu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
        // toggle 'active' — CSS shows the menu only when active is present
        navMenu.classList.toggle('active');
    });
}

/* ---- CONTACT FORM VALIDATION ----
   The null check prevents errors on pages that don't have the form. */
const form = document.getElementById('consoleForm');

if (form) {

    /* cache DOM references once — more efficient than querying on every keypress */
    const nameInput    = document.getElementById('fullName');
    const phoneInput   = document.getElementById('phone');
    const emailInput   = document.getElementById('email');
    const consoleInput = document.getElementById('consoleType');
    const modal        = document.getElementById('successModal');
    const closeModal   = document.getElementById('closeModal');

    /* -----------------------------------------------------------------------
       showError(input, message)
       Shows an inline error below the invalid field instead of using alert().
       Steps: add red border class → find the sibling error span → show message.
       ----------------------------------------------------------------------- */
    function showError(input, message) {
        input.classList.add('input-error');     // red border via CSS
        // find the next sibling span that holds the error text
        let errorSpan = input.nextElementSibling;
        if (errorSpan && errorSpan.classList.contains('field-error')) {
            errorSpan.textContent = message;
            errorSpan.style.display = 'block';
        }
    }

    /* -----------------------------------------------------------------------
       clearError(input)
       Removes the error state from a field — called when the user starts
       typing again and at the start of each new submit attempt.
       ----------------------------------------------------------------------- */
    function clearError(input) {
        input.classList.remove('input-error');  // remove red border
        let errorSpan = input.nextElementSibling;
        if (errorSpan && errorSpan.classList.contains('field-error')) {
            errorSpan.textContent = '';
            errorSpan.style.display = 'none';
        }
    }

    /* -----------------------------------------------------------------------
       REAL-TIME INPUT LISTENERS
       The 'input' event fires on every keystroke.
       .replace() with a regex strips disallowed characters as the user types.

       nameInput: /[^a-zA-Z\s]/g  — removes anything that isn't a letter or space.
       phoneInput: /[^0-9]/g       — removes anything that isn't a digit.
       clearError() removes the red border as soon as the user starts fixing it.
       ----------------------------------------------------------------------- */
    nameInput.addEventListener('input', function () {
        this.value = this.value.replace(/[^a-zA-Z\s]/g, '');
        clearError(this);
    });

    phoneInput.addEventListener('input', function () {
        this.value = this.value.replace(/[^0-9]/g, '');
        clearError(this);
    });

    emailInput.addEventListener('input', function () {
        clearError(this);
    });

    consoleInput.addEventListener('input', function () {
        clearError(this);
    });

    /* -----------------------------------------------------------------------
       SUBMIT VALIDATION
       event.preventDefault() stops the browser from sending data to a server.
       Everything here is client-side only.

       Rules:
       A) Empty check — no field can be blank.
       B) Name — only letters and spaces (/^[a-zA-Z\s]+$/).
       C) Phone — exactly 9 or 10 digits (/^\d{9,10}$/).
       D) Email — basic format check (must have @ and a dot in the domain).

       If any rule fails → showError() marks it and isValid becomes false.
       If all pass → show the success modal and reset the form.
       ----------------------------------------------------------------------- */
    form.addEventListener('submit', function (event) {
        event.preventDefault(); // keep it client-side

        // clear all previous errors before re-checking
        [nameInput, phoneInput, emailInput, consoleInput].forEach(clearError);

        // get trimmed values
        const fullName    = nameInput.value.trim();
        const phone       = phoneInput.value.trim();
        const email       = emailInput.value.trim();
        const consoleType = consoleInput.value.trim();

        let isValid = true; // assume valid; flip to false on any failure

        /* RULE A — empty field checks */
        if (!fullName) {
            showError(nameInput, '⚠ Please enter your full name.');
            isValid = false;
        }
        if (!phone) {
            showError(phoneInput, '⚠ Please enter your phone number.');
            isValid = false;
        }
        if (!email) {
            showError(emailInput, '⚠ Please enter your email address.');
            isValid = false;
        }
        if (!consoleType) {
            showError(consoleInput, '⚠ Please describe your console and its issue.');
            isValid = false;
        }

        // stop if any field was empty — no point checking further
        if (!isValid) return;

        /* RULE B — name: only letters and spaces */
        const nameRegex = /^[a-zA-Z\s]+$/;
        if (!nameRegex.test(fullName)) {
            showError(nameInput, '⚠ Name can only contain letters and spaces.');
            isValid = false;
        }

        /* RULE C — phone: 9 or 10 digits only */
        const phoneRegex = /^\d{9,10}$/;
        if (!phoneRegex.test(phone)) {
            showError(phoneInput, '⚠ Phone must be 9 or 10 digits (numbers only).');
            isValid = false;
        }

        /* RULE D — basic email format: something @ something . something */
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showError(emailInput, '⚠ Invalid email. Use the format: name@domain.com');
            isValid = false;
        }

        /* all rules passed — show success modal and reset the form */
        if (isValid) {
            modal.style.display = 'flex'; // flex centres the modal card
            form.reset();
        }
    });

    /* -----------------------------------------------------------------------
       MODAL CLOSE
       Arrow function used here — shorter syntax, same result.
       Setting display to 'none' hides the modal overlay.
       ----------------------------------------------------------------------- */
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    /* close modal if the user clicks on the dark backdrop outside the card */
    modal.addEventListener('click', function (event) {
        // event.target is what was actually clicked
        // only close if it's the overlay itself, not the inner card
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}
