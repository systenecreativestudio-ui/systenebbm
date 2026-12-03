(() => {
  const cfg = window.BIGGBOSSM_CONFIG || {};
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  const channel = cfg.youtubeChannel || 'https://www.youtube.com/';
  ['subscribe-link','updates-subscribe'].forEach(id => { const el=document.getElementById(id); if(el) el.href=channel; });
  const next = cfg.nextLink || 'updates.html';
  ['next-link','update-next-link'].forEach(id => { const el=document.getElementById(id); if(el) el.href=next; });
  ['next-message','update-next-message'].forEach(id => { const el=document.getElementById(id); if(el) el.textContent=cfg.nextMessage || 'Please visit live channel for next link.'; });
  const player = document.getElementById('live-player');
  const placeholder = document.getElementById('player-placeholder');
  if (player && cfg.youtubeEmbed) {
    let src = cfg.youtubeEmbed.trim();
    if (/^[\w-]{11}$/.test(src)) src = `https://www.youtube-nocookie.com/embed/${src}`;
    if (/^https:\/\/www\.youtube(?:-nocookie)?\.com\/embed\/[\w-]+/.test(src)) {
      player.src = src; player.hidden = false; if(placeholder) placeholder.hidden = true;
    }
  }
})();
