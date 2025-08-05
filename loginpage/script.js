// document.addEventListener('DOMContentLoaded', () => {
//   const form = document.querySelector('form');
//   const usernameInput = document.getElementById('username');
//   const passwordInput = document.getElementById('password');

//   form.addEventListener('submit', function (e) {
//     e.preventDefault(); // Prevent default form submission

//     const username = usernameInput.value.trim();
//     const password = passwordInput.value.trim();

//     // Basic validation
//     if (!username || !password) {
//       alert('Please enter both username and password.');
//       return;
//     }

//     // Simulate login check (replace with real backend later)
//     if (username === 'admin' && password === 'password123') {
//       alert('Login successful!');
//       // Redirect to product page or dashboard
//       window.location.href = 'index.html'; // or wherever your product page is
//     } else {
//       alert('Invalid username or password.');
//     }
//   });
// });
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('form');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    // Username validation
    if (username.length < 3) {
      alert('Username must be at least 3 characters long.');
      usernameInput.focus();
      return;
    }

    // Password validation: min 6 chars, at least one number and one uppercase letter
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;
    if (!passwordRegex.test(password)) {
      alert('Password must be at least 6 characters long and include at least one uppercase letter and one number.');
      passwordInput.focus();
      return;
    }

    // If validations pass
    alert('Login successful!'); 
    form.submit(); // or proceed with your login logic
  });
});
