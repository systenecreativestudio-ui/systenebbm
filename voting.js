(() => {
  const cfg = window.BIGGBOSSM_CONFIG || {};
  const names = cfg.contestants || ['Shijin','Neha','Mridhula','Gautham','Rahul Eashwar','Vipin'];
  const key = 'biggbossm-demo-votes-v1';
  const read = () => { try { return JSON.parse(localStorage.getItem(key) || '{}'); } catch { return {}; } };
  const save = data => localStorage.setItem(key, JSON.stringify(data));
  const options = document.getElementById('contestant-options');
  const results = document.getElementById('vote-results');
  const mini = document.getElementById('mini-vote');
  const feedback = document.getElementById('vote-feedback');
  function render() {
    const votes=read(); const total=names.reduce((s,n)=>s+(Number(votes[n])||0),0);
    if(options) options.innerHTML=names.map((n,i)=>`<label class="vote-option"><input type="radio" name="contestant" value="${escapeHtml(n)}" ${i===0?'required':''}><span>${escapeHtml(n)}</span></label>`).join('');
    const markup=names.map(n=>{const count=Number(votes[n])||0;const pct=total?Math.round(count/total*100):0;return `<div class="result-item"><div class="row-between"><strong>${escapeHtml(n)}</strong><span>${count} votes · ${pct}%</span></div><div class="bar"><span style="width:${pct}%"></span></div></div>`;}).join('');
    if(results) results.innerHTML=markup || '<p>No votes yet.</p>';
    if(mini) mini.innerHTML=`<p class="small-text">${total} demo votes recorded on this browser.</p><a class="btn small" href="voting.html">VOTE NOW</a>`;
  }
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  const form=document.getElementById('vote-form');
  if(form) form.addEventListener('submit',e=>{e.preventDefault();const selected=new FormData(form).get('contestant');if(!selected)return;const votes=read();votes[selected]=(Number(votes[selected])||0)+1;save(votes);if(feedback)feedback.textContent=`Your demo vote for ${selected} has been counted in this browser.`;render();});
  const reset=document.getElementById('reset-votes'); if(reset) reset.addEventListener('click',()=>{localStorage.removeItem(key);if(feedback)feedback.textContent='Demo vote counts reset on this browser.';render();});
  render();
})();
