
// forms.js - basic form validation for login/register/contact
function validateRequired(form){
  let ok = true;
  form.querySelectorAll('[data-required]').forEach(el => {
    const err = el.nextElementSibling;
    if (!el.value.trim()){
      ok=false; if (err){ err.textContent = 'هذا الحقل مطلوب'; err.hidden=false; }
    } else if (err){ err.textContent=''; err.hidden=true; }
  });
  return ok;
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('form[data-validate]').forEach(form => {
    form.addEventListener('submit', (e) => {
      if (!validateRequired(form)) e.preventDefault();
    });
  });
});
