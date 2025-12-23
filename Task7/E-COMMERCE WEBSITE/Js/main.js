document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent form submission
    let isValid = true;

    const email = document.getElementById('email');
    const password = document.getElementById('password');

    // Email validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.value || !emailPattern.test(email.value)) {
      email.classList.add('is-invalid');
      isValid = false;
    } else {
      email.classList.remove('is-invalid');
    }

    // Password validation
    if (!password.value) {
      password.classList.add('is-invalid');
      isValid = false;
    } else {
      password.classList.remove('is-invalid');
    }

    if (isValid) {
      // Proceed with login logic here (e.g., send data to server)
      alert('Login successful!');
      // You can also redirect or clear the form
      // window.location.href = '/dashboard';
    }
  });
