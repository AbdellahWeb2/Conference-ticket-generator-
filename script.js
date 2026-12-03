const ticketForm = document.querySelector(".ticket-form");
const homePage1 = document.querySelector(".home-page-1");
const homePage2 = document.querySelector(".home-page-2");

const avatarInput = document.querySelector("#avatar");
const fullNameInput = document.querySelector("#full-name");
const emailInput = document.querySelector("#email");
const githubInput = document.querySelector("#github");

const uploadArea = document.querySelector(".upload-area");
const uploadLabel = document.querySelector(".upload-label");

const ticketName = document.querySelector(".ticket-name");
const ticketEmail = document.querySelector(".paragraph span");
const ticketAvatar = document.querySelector(".ticket-avatar");
const ticketFullName = document.querySelector(".ticket-full-name");
const ticketGithub = document.querySelector(".ticket-github");

const MAX_FILE_SIZE = 500 * 1024;

let avatarURL = null;

// عرض رسالة خطأ أسفل الحقل
function showError(element, message) {
  let error = element.parentElement.querySelector(".error-message");

  if (!error) {
    error = document.createElement("p");
    error.className = "error-message";
    error.style.color = "#ff6b6b";
    error.style.fontSize = "14px";
    error.style.marginTop = "6px";
    element.parentElement.appendChild(error);
  }

  error.textContent = message;
}

// إزالة رسالة الخطأ
function clearError(element) {
  const error = element.parentElement.querySelector(".error-message");

  if (error) {
    error.remove();
  }
}

// التحقق من الاسم
function validateName() {
  const name = fullNameInput.value.trim();

  if (name === "") {
    showError(fullNameInput, "Please enter your full name.");
    return false;
  }

  clearError(fullNameInput);
  return true;
}

// التحقق من البريد الإلكتروني
function validateEmail() {
  const email = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    showError(emailInput, "Please enter your email address.");
    return false;
  }

  if (!emailPattern.test(email)) {
    showError(emailInput, "Please enter a valid email address.");
    return false;
  }

  clearError(emailInput);
  return true;
}

// التحقق من اسم GitHub
function validateGithub() {
  const username = githubInput.value.trim();

  if (username === "") {
    showError(githubInput, "Please enter your GitHub username.");
    return false;
  }

  clearError(githubInput);
  return true;
}

// التحقق من الصورة الشخصية ومعاينتها
function validateAvatar() {
  const file = avatarInput.files[0];

  if (!file) {
    showError(uploadArea, "Please upload your avatar.");
    return false;
  }

  if (!["image/jpeg", "image/png"].includes(file.type)) {
    showError(uploadArea, "Only JPG and PNG images are allowed.");
    return false;
  }

  if (file.size > MAX_FILE_SIZE) {
    showError(uploadArea, "Your image must be smaller than 500KB.");
    return false;
  }

  clearError(uploadArea);

  if (avatarURL) {
    URL.revokeObjectURL(avatarURL);
  }

  avatarURL = URL.createObjectURL(file);

  ticketAvatar.src = avatarURL;
  ticketAvatar.alt = "Your uploaded avatar";

  uploadLabel.innerHTML = `
    <img src="${avatarURL}" class="upload-icon" alt="Avatar preview"
      style="width: 60px; height: 60px; object-fit: cover; border-radius: 10px;">
    <p>Click to change your avatar</p>
  `;

  return true;
}

// التحقق المباشر عند تعديل الحقول
fullNameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
githubInput.addEventListener("input", validateGithub);

// التحقق من الصورة عند اختيارها
avatarInput.addEventListener("change", validateAvatar);

// منع السحب من فتح الصورة خارج الصفحة
uploadArea.addEventListener("dragover", function (event) {
  event.preventDefault();
});

uploadArea.addEventListener("drop", function (event) {
  event.preventDefault();

  const file = event.dataTransfer.files[0];

  if (file) {
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);
    avatarInput.files = dataTransfer.files;

    avatarInput.dispatchEvent(new Event("change"));
  }
});

// إنشاء التذكرة عند إرسال النموذج
ticketForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nameIsValid = validateName();
  const emailIsValid = validateEmail();
  const githubIsValid = validateGithub();
  const avatarIsValid = validateAvatar();

  if (
    !nameIsValid ||
    !emailIsValid ||
    !githubIsValid ||
    !avatarIsValid
  ) {
    return;
  }

  const name = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  let github = githubInput.value.trim();

  if (github.startsWith("@")) {
    github = github.slice(1);
  }

  // عرض البيانات على التذكرة
  ticketName.textContent = name;
  ticketEmail.textContent = email;
  ticketFullName.textContent = name;
  ticketGithub.textContent = "@" + github;

  // إخفاء صفحة النموذج وعرض التذكرة
  homePage1.style.display = "none";
  homePage2.style.display = "block";

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});