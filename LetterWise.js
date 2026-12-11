const $ = (id) => document.getElementById(id);
$('year').textContent = new Date().getFullYear();
function toast(message) {
  const el = $('toast'); 
  el.textContent = message; 
  el.classList.remove('opacity-0', 'translate-y-3');
  clearTimeout(window.toastTimer); window.toastTimer = setTimeout(() => el.classList.add('opacity-0', 'translate-y-3'), 2600);
}

const lessonContent = {
  primary: `<div class="flex items-start justify-between gap-4"><div><span class="text-xs font-bold uppercase tracking-wider text-amber-700">Primary learning path</span><h3 class="mt-1 text-xl font-black">Start with the basics</h3><p class="mt-2 text-sm leading-6 text-slate-600">A friendly letter often includes a greeting, an opening, your news or message, a closing and your name.</p></div><button class="close-lesson rounded-full border px-3 py-1 text-sm">Close</button></div><ol class="mt-5 grid gap-3 sm:grid-cols-2"><li class="rounded-xl bg-amber-50 p-4"><b>1. Greeting</b><p class="mt-1 text-sm">Dear Aunty, / Hello Ben,</p></li><li class="rounded-xl bg-amber-50 p-4"><b>2. Opening</b><p class="mt-1 text-sm">How are you? I hope you are well.</p></li><li class="rounded-xl bg-amber-50 p-4"><b>3. Main message</b><p class="mt-1 text-sm">Tell your news in a few clear sentences.</p></li><li class="rounded-xl bg-amber-50 p-4"><b>4. Closing</b><p class="mt-1 text-sm">I hope to see you soon. Your friend,</p></li></ol>`,
  secondary: `<div class="flex items-start justify-between gap-4"><div><span class="text-xs font-bold uppercase tracking-wider text-blue-700">Secondary learning path</span><h3 class="mt-1 text-xl font-black">Write with purpose and tone</h3><p class="mt-2 text-sm leading-6 text-slate-600">A strong letter is shaped by its audience, purpose and tone. Formal letters should be clear, respectful and well organised.</p></div><button class="close-lesson rounded-full border px-3 py-1 text-sm">Close</button></div><div class="mt-5 grid gap-3 sm:grid-cols-2"><div class="rounded-xl bg-blue-50 p-4"><b>Formal</b><p class="mt-1 text-sm">Use a respectful greeting, precise language, focused paragraphs and a suitable sign-off.</p></div><div class="rounded-xl bg-blue-50 p-4"><b>Informal</b><p class="mt-1 text-sm">Use a warm, natural voice while keeping your ideas easy to follow.</p></div><div class="rounded-xl bg-blue-50 p-4"><b>Persuade</b><p class="mt-1 text-sm">State your view, support it with reasons and examples, then suggest a practical action.</p></div><div class="rounded-xl bg-blue-50 p-4"><b>Revise</b><p class="mt-1 text-sm">Remove repetition, improve weak verbs and check that every paragraph supports your purpose.</p></div></div>`
};
document.querySelectorAll('.level-button').forEach(btn => btn.addEventListener('click', () => {
  const panel = $('lesson-panel'); panel.innerHTML = lessonContent[btn.dataset.level]; panel.classList.remove('hidden'); panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  panel.querySelector('.close-lesson').addEventListener('click', () => panel.classList.add('hidden'));
}));

$('prompt-select').addEventListener('change', e => $('prompt-text').textContent = e.target.value);
$('practice-text').addEventListener('input', e => {
  const words = e.target.value.trim() ? e.target.value.trim().split(/\s+/).length : 0;
  $('word-count').textContent = `${words} ${words === 1 ? 'word' : 'words'}`;
});
$('check-draft').addEventListener('click', () => {
  const text = $('practice-text').value.trim();
  if (!text) { $('feedback').textContent = 'Write a few sentences first. A rough first draft is absolutely fine.'; $('feedback').classList.remove('hidden'); return; }
  const hasGreeting = /\b(dear|hello|hi)\b/i.test(text);
  const hasClosing = /\b(yours|regards|best wishes|your friend|sincerely|faithfully)\b/i.test(text);
  const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim()).length;
  const wordCount = text.split(/\s+/).length;
  $('feedback').innerHTML = `<strong>Your structure check</strong><ul class="mt-2 list-disc space-y-1 pl-5"><li>${hasGreeting ? 'Good: a greeting appears in your draft.' : 'Consider adding a greeting, such as “Dear ...”.'}</li><li>${hasClosing ? 'Good: a sign-off appears in your draft.' : 'Remember to add a suitable sign-off and your name.'}</li><li>${paragraphs > 1 ? 'Good: you have separated ideas into paragraphs.' : 'Try separating your opening, main message and closing into paragraphs.'}</li><li>Your draft has ${wordCount} words. Read it aloud and check that each sentence makes sense.</li></ul><p class="mt-3 font-semibold">This is a simple structure guide, not an AI writer or a grammar grader. You remain the author.</p>`;
  $('feedback').classList.remove('hidden');
});
$('clear-draft').addEventListener('click', () => { $('practice-text').value = ''; $('word-count').textContent = '0 words'; $('feedback').classList.add('hidden'); });

const fields = ['letter-type', 'letter-date', 'letter-address', 'letter-recipient-address', 'letter-recipient', 'letter-opening', 'letter-body', 'letter-ending', 'letter-signoff', 'letter-name'];
const updatePreview = () => {
  $('preview-address').textContent = $('letter-address').value;
  const formal = $('letter-type').value === 'Formal';
  // Enforce the address rule in the form and preview, even if other page CSS
  // accidentally overrides Tailwind's .hidden utility.
  const recipientField = $('recipient-address-field');
  const recipientPreview = $('preview-recipient-address');
  if (formal) {
    recipientField.classList.remove('hidden');
    recipientField.style.removeProperty('display');
    recipientPreview.classList.remove('hidden');
    recipientPreview.style.removeProperty('display');
    recipientPreview.textContent = $('letter-recipient-address').value;
  } else {
    recipientField.classList.add('hidden');
    recipientField.style.setProperty('display', 'none', 'important');
    recipientPreview.classList.add('hidden');
    recipientPreview.style.setProperty('display', 'none', 'important');
    recipientPreview.textContent = '';
    // Do not carry an old formal recipient address into an informal draft.
    $('letter-recipient-address').value = '';
  }
  $('address-format-tip').textContent = formal
    ? 'Formal letters show both addresses: sender’s address on the right and recipient’s address on the left. Use respectful, official language.'
    : 'Informal letters show only the sender’s address and date. Use a friendly, conversational tone.';
  const date = $('letter-date').value;
  $('preview-date').textContent = date ? new Date(date + 'T12:00:00').toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : '';
  $('preview-recipient').textContent = $('letter-recipient').value || 'Dear ...';
  $('preview-opening').textContent = $('letter-opening').value || 'Your opening sentence will appear here.';
  $('preview-body').textContent = $('letter-body').value || 'Your main message will appear here.';
  $('preview-ending').textContent = $('letter-ending').value || 'Your closing sentence will appear here.';
  $('preview-signoff').textContent = $('letter-signoff').value;
  $('preview-name').textContent = $('letter-name').value || 'Your name';
  $('letter-signoff').value = $('letter-signoff').value;
  $('letter-recipient').placeholder = formal ? 'e.g. Dear Sir/Madam,' : 'e.g. Dear Maya,';
  $('letter-opening').placeholder = formal ? 'I am writing to respectfully request...' : 'How are you? I hope you are well...';
  $('letter-signoff').value = $('letter-signoff').value;
};
fields.forEach(id => $(id).addEventListener('input', updatePreview));
fields.forEach(id => $(id).addEventListener('change', updatePreview));
updatePreview(); // Apply the correct address layout on first load.
$('print-letter').addEventListener('click', () => {
  // Build a clean print document from form values, not the styled on-screen preview.
  const escapeHTML = value => String(value || '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
  const textBlock = value => escapeHTML(value);
  const address = $('letter-address').value.trim();
  const recipientAddress = $('letter-recipient-address').value.trim();
  const rawDate = $('letter-date').value;
  const dateText = rawDate
    ? new Date(rawDate + 'T12:00:00').toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
    : '';
  const recipient = $('letter-recipient').value.trim();
  const opening = $('letter-opening').value.trim();
  const message = $('letter-body').value.trim();
  const ending = $('letter-ending').value.trim();
  const signoff = $('letter-signoff').value.trim();
  const name = $('letter-name').value.trim();
  const formal = $('letter-type').value === 'Formal';
  if (!address || (formal && !recipientAddress)) { toast(formal ? 'Add the sender’s and recipient’s addresses before printing this formal letter.' : 'Add your sender’s address before printing this informal letter.'); return; }

  const win = window.open('', '_blank');
  if (!win) { toast('Please allow pop-ups to print your letter.'); return; }

  win.document.open();
  win.document.write(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My ${formal ? 'Formal' : 'Informal'} Letter</title>
  <style>
    @page { size: A4; margin: 25mm 25mm 22mm; }
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; }
    body { color: #182b49; background: #fff; font-family: "Times New Roman", Georgia, serif; font-size: 12pt; line-height: 1.6; overflow-wrap: anywhere; }
    .letter { width: 100%; max-width: 160mm; margin: 0 auto; }
    .sender { text-align: right; white-space: normal; margin: 0 0 3mm; }
    .date { text-align: right; margin: 0 0 12mm; }
    .recipient-address { text-align: left; white-space: pre-wrap; margin: 12mm 0 7mm; }
    .recipient { text-align: left; margin: 0 0 7mm; font-weight: normal; }
    .paragraph { text-align: left; margin: 0 0 5mm; white-space: pre-wrap; overflow-wrap: anywhere; orphans: 3; widows: 3; }
    .signoff { text-align: left; margin: 8mm 0 0; break-after: avoid; }
    .name { text-align: left; margin: 1mm 0 0; font-weight: bold; break-before: avoid; }
    @media screen { body { background: #eef2f7; padding: 24px; } .letter { background: white; min-height: 297mm; padding: 25mm; box-shadow: 0 8px 30px rgba(24,43,73,.12); } }
    @media print { html, body { width: auto; min-height: 0; } body { padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; } .letter { width: auto; max-width: none; min-height: 0; margin: 0; padding: 0; box-shadow: none; background: #fff; } p { page-break-inside: avoid; } }
  </style>
</head>
<body>
  <main class="letter">
    ${address ? `<p class="sender">${textBlock(address)}</p>` : ''}
    ${dateText ? `<p class="date">${escapeHTML(dateText)}</p>` : ''}
    ${formal && recipientAddress ? `<p class="recipient-address">${textBlock(recipientAddress)}</p>` : ''}
    ${recipient ? `<p class="recipient">${textBlock(recipient)}</p>` : ''}
    ${opening ? `<p class="paragraph">${textBlock(opening)}</p>` : ''}
    ${message ? `<p class="paragraph">${textBlock(message)}</p>` : ''}
    ${ending ? `<p class="paragraph">${textBlock(ending)}</p>` : ''}
    ${signoff ? `<p class="signoff">${textBlock(signoff)}</p>` : ''}
    ${name ? `<p class="name">${textBlock(name)}</p>` : ''}
  </main>
  <script>
    window.addEventListener('load', () => { setTimeout(() => { window.focus(); window.print(); }, 250); });
  <\/script>
</body>
</html>`);
  win.document.close();
});
$('reset-builder').addEventListener('click', () => {
  fields.forEach(id => { if ($(id).tagName === 'SELECT') $(id).selectedIndex = 0; else $(id).value = ''; });
  updatePreview(); toast('Your letter builder is ready for a fresh start.');
});

document.querySelectorAll('.check-item').forEach(item => item.addEventListener('change', () => {
  const total = document.querySelectorAll('.check-item').length;
  const checked = document.querySelectorAll('.check-item:checked').length;
  $('check-progress').textContent = `${checked} / ${total}`;
  $('progress-bar').style.width = `${checked / total * 100}%`;
  if (checked === total) toast('Excellent work — your letter has passed your checklist!');
}));

let limit = true;

const element = document.querySelector(".display");

document.addEventListener("DOMContentLoaded", () => {

  if (limit) {
    element.classList.remove("hidden");
  }

  setTimeout(() => {
    limit = false;

    if (!limit) {
      element.classList.add("hidden");
    }

  }, 5000);

});