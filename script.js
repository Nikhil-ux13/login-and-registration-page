// Tabs toggle
const loginTab = document.getElementById("login-tab");
const signupTab = document.getElementById("signup-tab");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");

loginTab.addEventListener("click", () => {
  loginTab.classList.add("active");
  signupTab.classList.remove("active");
  loginForm.classList.add("active");
  signupForm.classList.remove("active");
});

signupTab.addEventListener("click", () => {
  signupTab.classList.add("active");
  loginTab.classList.remove("active");
  signupForm.classList.add("active");
  loginForm.classList.remove("active");
});

// Password toggle
function togglePassword(btnId, inputId) {
  const btn = document.getElementById(btnId);
  const input = document.getElementById(inputId);
  btn.addEventListener("click", () => {
    if (input.type === "password") {
      input.type = "text";
      btn.innerHTML = '<i class="fa-regular fa-eye-slash"></i>';
    } else {
      input.type = "password";
      btn.innerHTML = '<i class="fa-regular fa-eye"></i>';
    }
  });
}

togglePassword("toggleLoginPassword", "loginPassword");
togglePassword("toggleSignupPassword", "signupPassword");

// OTP functionality
const getOtpBtn = document.getElementById("getOtp");
const signupEmail = document.getElementById("signupEmail");
const signupOtp = document.getElementById("signupOtp");

getOtpBtn.addEventListener("click", async () => {
  const email = signupEmail.value;
  if (!email) return alert("Enter your email first!");

  const res = await fetch("http://localhost:5000/send-otp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email })
  });

  const data = await res.json();
  alert(data.message);
});

// Registration submit with OTP verification
signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = signupEmail.value;
  const otp = signupOtp.value;

  if (!otp) return alert("Please enter the OTP sent to your email");

  const res = await fetch("http://localhost:5000/verify-otp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, otp })
  });

  const data = await res.json();
  if (data.success) {
    alert("Registration Successful!");
    signupForm.reset();
  } else {
    alert(data.message);
  }
});

// Login submit demo
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Login Successful (Demo)");
});
