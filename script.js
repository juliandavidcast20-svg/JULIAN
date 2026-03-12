document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    // Validación simple
    if (user === "admin" && pass === "1234") {
        document.getElementById('login-section').classList.add('hidden');
        document.getElementById('loader-wrapper').classList.remove('hidden');

        // Simular carga y mostrar portal
        setTimeout(() => {
            document.getElementById('loader-wrapper').classList.add('hidden');
            document.getElementById('main-portal').classList.remove('hidden');
            document.getElementById('user-name').innerText = user;
        }, 1200);
    } else {
        // Mostrar error con color
        const error = document.getElementById('error-msg');
        error.classList.remove('hidden');
        setTimeout(() => error.classList.add('hidden'), 3000);
    }
});