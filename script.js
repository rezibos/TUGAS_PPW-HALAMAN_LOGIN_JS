/**
 * Neobrutalism Login Form - Main JavaScript
 * Handles form validation, password visibility toggle, and login submission
 */

// DOM Elements
const emailEl = document.getElementById('email');
const passEl = document.getElementById('password');
const btn = document.getElementById('login-btn');
const eyeBtn = document.getElementById('eye-btn');
const errEmail = document.getElementById('err-email');
const errPass = document.getElementById('err-pass');

/**
 * Toggle password visibility
 * Switches between password dots and visible text
 */
eyeBtn.addEventListener('click', () => {
    const eyeOpen = eyeBtn.querySelector('.eye-open');
    const eyeClosed = eyeBtn.querySelector('.eye-closed');
    
    if (passEl.type === 'password') {
        passEl.type = 'text';
        eyeOpen.style.display = 'none';
        eyeClosed.style.display = 'block';
    } else {
        passEl.type = 'password';
        eyeOpen.style.display = 'block';
        eyeClosed.style.display = 'none';
    }
});

/**
 * Validate email and password fields
 * @returns {boolean} true if valid, false otherwise
 */
function validate() {
    let ok = true;

    // Email validation
    if (!emailEl.value.includes('@')) {
        errEmail.classList.add('show');
        emailEl.style.borderColor = '#FF5C5C';
        ok = false;
    } else {
        errEmail.classList.remove('show');
        emailEl.style.borderColor = '#111';
    }

    // Password validation (minimum 6 characters)
    if (passEl.value.length < 6) {
        errPass.classList.add('show');
        passEl.style.borderColor = '#FF5C5C';
        ok = false;
    } else {
        errPass.classList.remove('show');
        passEl.style.borderColor = '#111';
    }

    return ok;
}

/**
 * Handle login button click
 * Validates form and shows loading animation
 */
btn.addEventListener('click', () => {
    if (!validate()) return;

    // Show loading state
    btn.classList.add('loading');

    // Simulate API call (2 seconds)
    setTimeout(() => {
        btn.classList.remove('loading');
        btn.classList.add('success');
        btn.querySelector('.btn-text').textContent = '✓ BERHASIL MASUK!';
    }, 2000);
});

/**
 * Clear error states on input change
 * Resets border color and shadow when user starts typing
 */
[emailEl, passEl].forEach(el => {
    el.addEventListener('input', () => {
        el.style.borderColor = '#111';
        el.style.boxShadow = '4px 4px 0 #111';
    });
});
