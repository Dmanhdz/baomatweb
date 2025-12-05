// Frontend login handler that talks to the backend /login (or /login-secure) endpoint.
// This file is moved under public/ so it is served as a static asset by Express.

const LOGIN_ENDPOINT = "/login"; // change to "/login-secure" when testing the secure version

document.addEventListener("DOMContentLoaded", () => {
  const loginOverlay = document.getElementById("loginOverlay");
  const loginForm = document.getElementById("loginForm");
  const loginError = document.getElementById("loginError");
  const appContainer = document.getElementById("appContainer");

  if (!loginForm) return;

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginError.textContent = "";

    const username = document.getElementById("usernameInput").value;
    const password = document.getElementById("passwordInput").value;

    try {
      const res = await fetch(LOGIN_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        loginError.textContent =
          data.message || "Đăng nhập thất bại. Vui lòng thử lại.";
        return;
      }

      // Success: hide overlay and show the app
      loginOverlay.style.display = "none";
      appContainer.style.display = "flex";
    } catch (err) {
      console.error("Login error", err);
      loginError.textContent = "Lỗi kết nối tới máy chủ.";
    }
  });
});


