// Contact form: posts to /api/contact (Cloudflare Worker) and shows a thank-you note.
{
  const f = document.getElementById('cform');
  if (f) {
    const box = f.parentElement, st = f.querySelector('.cf-status'), done = box.querySelector('.cf-done');
    f.elements.started.value = Date.now();
    const finish = () => { f.hidden = true; done.hidden = false; };
    const fail = m => { st.textContent = m; st.className = 'cf-status err'; };
    const q = new URLSearchParams(location.search);
    if (q.get('sent')) finish();
    if (q.get('error')) fail('Sorry, the message could not be sent. Please try again.');
    f.addEventListener('submit', e => {
      e.preventDefault();
      const n = f.elements.name.value.trim(), em = f.elements.email.value.trim(), m = f.elements.message.value.trim();
      if (!n || !em || !m) return fail('Please fill in your name, email and message.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) return fail('Please enter a valid email address.');
      const b = f.querySelector('button'); b.disabled = true; st.textContent = 'Sending…'; st.className = 'cf-status';
      fetch(f.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) })
        .then(r => r.json().catch(() => ({ ok: false })))
        .then(r => { if (r.ok) finish(); else { fail(r.error || 'Sorry, the message could not be sent. Please try again.'); b.disabled = false; } })
        .catch(() => { fail('Sorry, the message could not be sent. Please check your connection and try again.'); b.disabled = false; });
    });
  }
}
