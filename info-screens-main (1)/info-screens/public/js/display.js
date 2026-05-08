function initEmployeeInterface(role, onReady) {
  const overlay = document.getElementById("auth-overlay");
  const input = document.getElementById("auth-key-input");
  const submitBtn = document.getElementById("auth-submit-btn");
  const errorEl = document.getElementById("auth-error");

  if (!overlay) {
    console.error("[display.js] #auth-overlay not found");
    return;
  }

  const socket = io();

  function showError(msg) {
    errorEl.textContent = msg;
    errorEl.classList.add("visible");
    input.value = "";
    input.focus();
  }

  function attemptAuth() {
    const key = input.value.trim();
    if (!key) {
      input.focus();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Verifying…";
    errorEl.classList.remove("visible");

    socket.emit("auth", { role, key }, (response) => {
      submitBtn.disabled = false;
      submitBtn.textContent = "Unlock";

      if (response && response.success) {
        overlay.remove();
        onReady(socket);
      } else {
        showError(response?.error || "Invalid access key. Please try again.");
      }
    });
  }

  submitBtn.addEventListener("click", attemptAuth);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") attemptAuth();
  });
  input.focus();
}

function syncModeStrip(mode) {
  const strip = document.getElementById("mode-strip");
  if (!strip) return;
  strip.className = `mode-strip mode-${mode || "idle"}`;
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("fullscreenBtn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  });
});
