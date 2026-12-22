const workshops = [
  { id: 'W1', title: 'HTML Basics', category: 'Web', fee: 500, capacity: 10, booked: 6, visual: 'lime', description: 'Build a clear page structure with semantic HTML.' },
  { id: 'W2', title: 'CSS Layout', category: 'Web', fee: 700, capacity: 12, booked: 12, visual: 'coral', description: 'Create flexible layouts with modern CSS tools.' },
  { id: 'W3', title: 'Bootstrap Start', category: 'Web', fee: 800, capacity: 10, booked: 4, visual: 'blue', description: 'Prototype responsive interfaces with Bootstrap components.' },
  { id: 'W4', title: 'Excel Skills', category: 'Data', fee: 600, capacity: 15, booked: 5, visual: 'ink', description: 'Use formulas, tables, filters and charts for decisions.' },
  { id: 'W5', title: 'Access Basics', category: 'Data', fee: 650, capacity: 12, booked: 9, visual: 'cream', description: 'Design tables, queries, forms and reports in Access.' },
  { id: 'W6', title: 'AI Literacy', category: 'AI', fee: 400, capacity: 20, booked: 10, visual: 'sand', description: 'Verify AI-assisted work and document responsible use.' }
];

const $ = (selector) => document.querySelector(selector);
const grid = $('#workshop-grid');
const select = $('#workshop-select');
const state = { selected: null, quantity: 1, filter: 'All', search: '' };
function available(workshop) { return workshop.capacity - workshop.booked; }
function money(value) { return `PKR${Number(value).toLocaleString('en-PK')}`; }

function card(workshop) {
  const places = available(workshop); const soldOut = places === 0;
  return `<article class="card" data-id="${workshop.id}"><div class="card-visual visual-${workshop.visual}"><div class="visual-shape"></div></div><span class="card-tag">${workshop.id} · ${workshop.category}</span><h3>${workshop.title}</h3><p class="card-description">${workshop.description}</p><div class="card-bottom"><div class="card-meta">Fee: ${money(workshop.fee)}<br>Capacity: ${workshop.capacity} · Booked: ${workshop.booked}<br><strong>${soldOut ? 'Sold out' : `${places} available`}</strong></div><button class="book-card" type="button" data-id="${workshop.id}">${soldOut ? 'View sold-out session' : 'Book a spot'} ↗</button></div></article>`;
}
function render() {
  const term = state.search.toLowerCase();
  const visible = workshops.filter((w) => (state.filter === 'All' || w.category === state.filter) && `${w.id} ${w.title} ${w.category}`.toLowerCase().includes(term));
  grid.innerHTML = visible.map(card).join(''); $('#empty-state').hidden = visible.length > 0;
  grid.querySelectorAll('.book-card').forEach((button) => button.addEventListener('click', () => choose(button.dataset.id)));
}
function populateSelect() { select.innerHTML = '<option value="">Select a workshop…</option>' + workshops.map((w) => `<option value="${w.id}">${w.id} — ${w.title}${available(w) === 0 ? ' (sold out)' : ''}</option>`).join(''); }
function choose(id) { const workshop = workshops.find((w) => w.id === id); if (!workshop || available(workshop) === 0) { $('#booking-status').textContent = `${workshop.title} is sold out; no seats are available.`; return; } state.selected = workshop; state.quantity = 1; select.value = id; updateSummary(); $('#booking').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
function updateSummary() {
  const w = state.selected; $('#nav-count').textContent = w ? state.quantity : 0;
  if (!w) { $('#summary-empty').hidden = false; $('#summary-content').hidden = true; $('#booking-status').textContent = 'Choose a workshop to get started.'; return; }
  $('#summary-empty').hidden = true; $('#summary-content').hidden = false; $('#booking-status').textContent = `${available(w) - state.quantity} places remaining after this booking.`;
  const colors = { lime: '#cce86b', coral: '#ef8065', blue: '#9dc7d9', ink: '#202220', cream: '#e7d6b8', sand: '#dfb998' }; $('#summary-color').style.background = colors[w.visual]; $('#summary-name').textContent = `${w.id} · ${w.title}`; $('#summary-meta').textContent = `${w.category} · ${available(w)} available`; $('#summary-seats').textContent = state.quantity; $('#summary-total').textContent = money(w.fee * state.quantity); $('#quantity').value = state.quantity; $('#quantity-output').textContent = state.quantity; $('#decrease').disabled = state.quantity === 1; $('#increase').disabled = state.quantity === available(w);
}
function showError(field, message) { const input = $(`#${field}`); const error = $(`#${field}-error`); if (input) input.classList.toggle('invalid', Boolean(message)); if (error) error.textContent = message; return !message; }
populateSelect(); render(); updateSummary();
$('#search').addEventListener('input', (event) => { state.search = event.target.value; render(); });
document.querySelectorAll('.filter').forEach((button) => button.addEventListener('click', () => { state.filter = button.dataset.filter; document.querySelectorAll('.filter').forEach((b) => b.classList.toggle('active', b === button)); render(); }));
select.addEventListener('change', (event) => event.target.value ? choose(event.target.value) : (state.selected = null, state.quantity = 1, updateSummary()));
$('#decrease').addEventListener('click', () => { if (state.selected) { state.quantity -= 1; updateSummary(); } }); $('#increase').addEventListener('click', () => { if (state.selected) { state.quantity += 1; updateSummary(); } });
$('#booking-form').addEventListener('submit', (event) => {
  event.preventDefault(); let valid = true; valid = showError('name', $('#name').value.trim() ? '' : 'Enter a name.') && valid; valid = showError('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('#email').value.trim()) ? '' : 'Enter a valid email.') && valid; valid = showError('workshop', state.selected ? '' : 'Choose a workshop.') && valid; valid = showError('quantity', state.selected && Number.isInteger(state.quantity) && state.quantity >= 1 && state.quantity <= available(state.selected) ? '' : 'Choose an available whole-number quantity.') && valid; $('#consent-error').textContent = $('#consent').checked ? '' : 'Accept the confirmation terms.'; valid = $('#consent').checked && valid; if (!valid) { (document.querySelector('.invalid') || $('#consent')).focus(); return; }
  $('#toast').textContent = `Booking confirmed for ${state.selected.title}. Total ${money(state.selected.fee * state.quantity)}.`; $('#toast').classList.add('show'); setTimeout(() => $('#toast').classList.remove('show'), 5000); event.target.reset(); state.selected = null; state.quantity = 1; select.value = ''; updateSummary();
});

