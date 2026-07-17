// ===== CV CHECKER: Toggle between Upload / Paste =====

const toggleBtns = document.querySelectorAll('.toggle-btn');
const uploadPanel = document.getElementById('upload-panel');
const pastePanel = document.getElementById('paste-panel');

toggleBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove "active" from all buttons, then add it to the one clicked
    toggleBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Check which mode this button represents
    const mode = btn.dataset.mode; // reads data-mode="upload" or "paste"

    if (mode === 'upload') {
      uploadPanel.classList.remove('hidden');
      pastePanel.classList.add('hidden');
    } else {
      pastePanel.classList.remove('hidden');
      uploadPanel.classList.add('hidden');
    }
  });
});

// ===== CV CHECKER: Show selected file name =====

const fileInput = document.getElementById('cv-file');
const fileNameDisplay = document.getElementById('file-name');

fileInput.addEventListener('change', () => {
  if (fileInput.files.length > 0) {
    fileNameDisplay.textContent = `Selected: ${fileInput.files[0].name}`;
  }
});

// ===== CV CHECKER: Extract text from uploaded file =====

// Tell PDF.js where to find its helper file (required setup step)
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

async function extractTextFromFile(file) {
  const fileType = file.name.split('.').pop().toLowerCase();

  if (fileType === 'pdf') {
    return await extractTextFromPDF(file);
  } else if (fileType === 'docx' || fileType === 'doc') {
    return await extractTextFromWord(file);
  } else {
    alert('Unsupported file type');
    return '';
  }
}

async function extractTextFromPDF(file) {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  let fullText = '';

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items.map(item => item.str).join(' ');
    fullText += pageText + '\n';
  }

  return fullText;
}

async function extractTextFromWord(file) {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer: arrayBuffer });
  return result.value;
}

// ===== CV CHECKER: Send CV to AI and get feedback =====

const checkCvBtn = document.getElementById('check-cv-btn');

checkCvBtn.addEventListener('click', async () => {
  let cvText = '';

  const activeMode = document.querySelector('.toggle-btn.active').dataset.mode;

  if (activeMode === 'upload') {
    if (fileInput.files.length === 0) {
      alert('Please upload a file first');
      return;
    }
    cvText = await extractTextFromFile(fileInput.files[0]);
  } else {
    cvText = document.getElementById('cv-text').value;
    if (cvText.trim() === '') {
      alert('Please paste your CV text first');
      return;
    }
  }

  // Show some kind of loading state (we'll style this properly later)
  console.log('Sending CV to AI for review...');

  // Send the extracted CV text to our Cloudflare Worker
  const response = await fetch('https://prepai-checker.ferdinandchisom7.workers.dev/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ cvText: cvText })
  });

  const result = await response.json();

  console.log('AI response:', result); // temporary, so we can see what comes back

});

// ===== Activate Lucide icons (if you're using them anywhere) =====
lucide.createIcons();

// ===== All the login.html JS command =====


const loginForm = document.getElementById('login-form');

if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    // Stop the form from reloading the page
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    let valid = true;

    // Clear previous errors first
    document.getElementById('email-error').textContent = '';
    document.getElementById('password-error').textContent = '';

    // Check email is not empty and looks like a real email
    if (email === '') {
      document.getElementById('email-error').textContent = 'Please enter your email';
      valid = false;
    } else if (!email.includes('@') || !email.includes('.')) {
      document.getElementById('email-error').textContent = 'Please enter a valid email address';
      valid = false;
    }

    // Check password is not empty
    if (password === '') {
      document.getElementById('password-error').textContent = 'Please enter your password';
      valid = false;
    } else if (password.length < 6) {
      document.getElementById('password-error').textContent = 'Password must be at least 6 characters';
      valid = false;
    }

    // If everything is valid, we'd normally call a backend here
    // For now, just log success and redirect to the main page
    if (valid) {
      console.log('Login valid — ready to connect to backend later');
      window.location.href = 'index.html';
    }
  });
}

// ===== SHOW/HIDE PASSWORD TOGGLE =====

const togglePassword = document.getElementById('toggle-password');
const passwordInput = document.getElementById('password');

if (togglePassword) {
  togglePassword.addEventListener('click', () => {
    if (passwordInput.type === 'password') {
      passwordInput.type = 'text';
      togglePassword.textContent = 'Hide';
    } else {
      passwordInput.type = 'password';
      togglePassword.textContent = 'Show';
    }
  });
}


//============ ALL SIGNUP JS COMMAND ======//

const signupForm = document.getElementById('signup-form');

if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullname = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirm-password').value.trim();
    const terms = document.getElementById('terms').checked;

    let valid = true;

    // Clear all previous errors first
    document.getElementById('fullname-error').textContent = '';
    document.getElementById('email-error').textContent = '';
    document.getElementById('password-error').textContent = '';
    document.getElementById('confirm-error').textContent = '';
    document.getElementById('terms-error').textContent = '';

    // Full name check
    if (fullname === '') {
      document.getElementById('fullname-error').textContent = 'Please enter your full name';
      valid = false;
    } else if (fullname.length < 2) {
      document.getElementById('fullname-error').textContent = 'Name must be at least 2 characters';
      valid = false;
    }

    // Email check
    if (email === '') {
      document.getElementById('email-error').textContent = 'Please enter your email';
      valid = false;
    } else if (!email.includes('@') || !email.includes('.')) {
      document.getElementById('email-error').textContent = 'Please enter a valid email address';
      valid = false;
    }

    // Password check
    if (password === '') {
      document.getElementById('password-error').textContent = 'Please enter a password';
      valid = false;
    } else if (password.length < 6) {
      document.getElementById('password-error').textContent = 'Password must be at least 6 characters';
      valid = false;
    }

    // Confirm password check
    if (confirmPassword === '') {
      document.getElementById('confirm-error').textContent = 'Please confirm your password';
      valid = false;
    } else if (password !== confirmPassword) {
      document.getElementById('confirm-error').textContent = 'Passwords do not match';
      valid = false;
    }

    // Terms check
    if (!terms) {
      document.getElementById('terms-error').textContent = 'You must agree to the terms to continue';
      valid = false;
    }

    // If everything is valid, we'd normally send data to backend here
    // For now, redirect to login page after successful signup
    if (valid) {
      console.log('Signup valid — ready to connect to backend later');
      window.location.href = 'login.html';
    }
  });
}

// ===== SHOW/HIDE CONFIRM PASSWORD TOGGLE =====

const toggleConfirm = document.getElementById('toggle-confirm');
const confirmInput = document.getElementById('confirm-password');

if (toggleConfirm) {
  toggleConfirm.addEventListener('click', () => {
    if (confirmInput.type === 'password') {
      confirmInput.type = 'text';
      toggleConfirm.textContent = 'Hide';
    } else {
      confirmInput.type = 'password';
      toggleConfirm.textContent = 'Show';
    }
  });
}