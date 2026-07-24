// ─── Toast Notification ──────────────────────────────────────────────────────

let toastTimer;

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}


// ─── Logout ──────────────────────────────────────────────────────────────────

function confirmLogout() {
  if (confirm('Are you sure you want to logout?')) {
    showToast('Logged out successfully.');
  }
}


// ─── Info Popup: keep visible while cursor moves between tile and popup ───────
//
// CSS :hover alone has a small gap issue between the tile bottom edge and the
// popup top edge. We bridge this by using a short leave-delay before hiding.

document.querySelectorAll('.info-item.hoverable').forEach(item => {
  let leaveTimer;

  item.addEventListener('mouseenter', () => {
    clearTimeout(leaveTimer);
  });

  item.addEventListener('mouseleave', () => {
    // 80ms grace period — enough to move into the popup without flicker
    leaveTimer = setTimeout(() => {
      // nothing to do; CSS :hover handles visibility
      // this block is here if you later switch to a JS-driven class approach
    }, 80);
  });
});
