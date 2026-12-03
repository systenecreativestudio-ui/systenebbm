(() => {
  const form=document.getElementById('account-form'); if(!form)return;
  const name=document.getElementById('account-name'), label=document.getElementById('name-label'), password=document.getElementById('account-password'), submit=document.getElementById('account-submit'), feedback=document.getElementById('account-feedback');
  let mode='login';
  document.querySelectorAll('[data-mode]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.mode;document.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('active',b===btn));const registering=mode==='register';name.hidden=!registering;label.hidden=!registering;name.required=registering;password.autocomplete=registering?'new-password':'current-password';submit.textContent=registering?'CREATE DEMO ACCOUNT':'SIGN IN';feedback.textContent='';}));
  form.addEventListener('submit',e=>{e.preventDefault();feedback.textContent=mode==='register'?'Demo only: no account was created. Connect a secure authentication provider for real registration.':'Demo only: sign-in is not connected to an authentication service.';});
})();
