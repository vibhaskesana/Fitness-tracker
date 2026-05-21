document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.querySelector('.register-form form');
    const modal = document.querySelector('.modal');
    const modalContent = document.querySelector('.modal-content');
    const closeModal = document.querySelector('.close-modal');
    const modalMessage = document.getElementById('modal-message');

    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    if (registerForm) {
        registerForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const username = document.getElementById('username').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm_password').value;

            // Check if fields are filled
            if (!username || !email || !password || !confirmPassword) {
                modalMessage.textContent = 'Please fill in all fields.';
                modal.style.display = 'flex';
                return;
            }

            // Passwords must match
            if (password !== confirmPassword) {
                modalMessage.textContent = 'Passwords do not match.';
                modal.style.display = 'flex';
                return;
            }

            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                modalMessage.textContent = 'Please enter a valid email address.';
                modal.style.display = 'flex';
                return;
            }

            // Retrieve stored users from sessionStorage (or initialize as empty)
            let users = JSON.parse(sessionStorage.getItem('users')) || {};

            // Check if username exists
            if (users[username]) {
                modalMessage.textContent = 'Username already exists.';
                modal.style.display = 'flex';
                return;
            }

            // Store new user data
            users[username] = { email, password };
            sessionStorage.setItem('users', JSON.stringify(users));

            // Show success modal with countdown
            let countdown = 5;
            modalMessage.innerHTML = `<strong>Registration is complete.</strong><br>Redirecting to login in <span id="countdown">${countdown}</span> seconds...`;
            modal.style.display = 'flex';

            // Countdown logic for redirect
            const countdownInterval = setInterval(() => {
                countdown--;
                document.getElementById('countdown').textContent = countdown;
                if (countdown === 0) {
                    clearInterval(countdownInterval);
                    window.location.href = 'login.html';
                }
            }, 1000);
        });
    }
});