// ─── Academic Navigation ─────────────────────────────────────────────────────

const divisionStudents = {
  'Primary School':   '142 students enrolled',
  'Secondary School': '98 students enrolled',
  'Junior College':   '76 students enrolled',
  'Degree College':   '54 students enrolled',
};

function selectNav(el, division) {
  // Remove active from all items
  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
  el.classList.add('active');

  // Update breadcrumb + sidebar footer
  document.getElementById('breadcrumbDiv').textContent = division;
  document.getElementById('activeDivName').textContent = division;
  document.getElementById('sidebar-div-sub') &&
    (document.getElementById('sidebar-div-sub').textContent = divisionStudents[division] || '');

  showToast(`Switched to ${division}`);
}


// ─── Approve / Reject ────────────────────────────────────────────────────────

function approveItem(btn, name) {
  const item = btn.closest('.approval-item');
  item.classList.add('approved');

  // Swap action buttons with a confirmed label
  const right = item.querySelector('.approval-right');
  const label = document.createElement('span');
  label.style.cssText = 'font-size:12px;font-weight:700;color:#16a34a;';
  label.textContent = '✓ Approved';
  right.querySelector('.approve-btn').replaceWith(label);
  right.querySelector('.reject-btn').remove();

  showToast(`Payment by ${name} approved.`);
}

function rejectItem(btn, name) {
  const item = btn.closest('.approval-item');
  item.classList.add('rejected');

  const right = item.querySelector('.approval-right');
  const label = document.createElement('span');
  label.style.cssText = 'font-size:12px;font-weight:700;color:#dc2626;';
  label.textContent = '✕ Rejected';
  right.querySelector('.approve-btn').remove();
  right.querySelector('.reject-btn').replaceWith(label);

  showToast(`Payment by ${name} rejected.`);
}


// ─── Toast ───────────────────────────────────────────────────────────────────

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
