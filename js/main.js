/**
 * MobiWash Online Booking System
 * Handles login validation and sidebar navigation.
 */

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");
  const usernameInput = document.getElementById("uname");
  const passwordInput = document.getElementById("pwd");
  const errorModal = document.querySelector(".modal");

  const validCredentials = {
    username: "admin",
    password: "password123",
  };

  function dismissModal() {
    if (errorModal) {
      errorModal.classList.remove("show");
    }
  }

  function showModal() {
    if (errorModal) {
      errorModal.classList.add("show");
    }
  }

  function validateLogin(event) {
    if (event) {
      event.preventDefault();
    }

    const username = usernameInput ? usernameInput.value.trim() : "";
    const password = passwordInput ? passwordInput.value : "";

    if (!username || !password) {
      showModal();
      return false;
    }

    if (
      username === validCredentials.username &&
      password === validCredentials.password
    ) {
      window.location.href = "index.html";
      return true;
    }

    showModal();
    if (passwordInput) {
      passwordInput.value = "";
      passwordInput.focus();
    }
    return false;
  }

  function toggleNav() {
    const sidebar = document.querySelector(".nav-sidebar");
    if (sidebar) {
      sidebar.classList.toggle("open");
    }
  }

  if (loginForm) {
    loginForm.addEventListener("submit", validateLogin);
  }

  if (errorModal) {
    dismissModal();
  }

  window.validateLogin = validateLogin;
  window.dismissModal = dismissModal;
  window.toggleNav = toggleNav;
});
