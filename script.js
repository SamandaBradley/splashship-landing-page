// Update the footer year automatically.
const yearElement = document.getElementById('year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Demo contact form: validates locally but does not send information to a server.
const contactForm = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
if (contactForm && formMsg) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if (!name || !email || !message) {
      formMsg.classList.remove('d-none', 'text-success');
      formMsg.classList.add('text-danger');
      formMsg.textContent = 'Please fill out all fields.';
      return;
    }
    formMsg.classList.remove('d-none', 'text-danger');
    formMsg.classList.add('text-success');
    formMsg.textContent = `Thanks, ${name}! Your message has been recorded in this local preview.`;
    contactForm.reset();
  });
}

// Open the quote calculator with the selected service already chosen.
const quoteModal = document.getElementById('quoteModal');
const shippingType = document.getElementById('shippingType');
document.querySelectorAll('.service-card').forEach(function (card) {
  card.addEventListener('click', function () {
    if (shippingType) shippingType.value = card.dataset.service;
  });
});

// Simple sample quote calculator. The figures are illustrative, not live rates.
const quoteForm = document.getElementById('quoteForm');
const quoteResult = document.getElementById('quoteResult');
if (quoteForm && quoteResult) {
  quoteForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const type = shippingType.value;
    const weight = Number(document.getElementById('packageWeight').value);
    const destination = document.getElementById('destination').value;
    if (!Number.isFinite(weight) || weight < 1 || weight > 500) {
      quoteResult.innerHTML = '<p class="text-danger mb-0 small">Please enter a weight between 1 and 500 lb.</p>';
      return;
    }
    const baseRates = { parcel: 8, freight: 32, ocean: 55 };
    const destinationMultipliers = { local: 1, regional: 1.7, international: 2.2 };
    const handling = { parcel: 2, freight: 12, ocean: 18 };
    const weightRate = { parcel: 1.15, freight: 0.8, ocean: 0.45 };
    const total = (baseRates[type] + weight * weightRate[type] + handling[type]) * destinationMultipliers[destination];
    const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(total);
    const serviceNames = { parcel: 'Parcel shipping', freight: 'Freight & pallets', ocean: 'Ocean cargo' };
    const destinationNames = { local: 'Kingston / local', regional: 'Caribbean', international: 'United States' };
    quoteResult.innerHTML = `<div class="estimate-label">SAMPLE ESTIMATED TOTAL</div><div class="estimate-price">${money}</div><div class="small text-secondary mt-2">${serviceNames[type]} · ${weight} lb · ${destinationNames[destination]}</div><div class="estimate-note mt-2">Illustrative calculation only. Actual pricing may vary by dimensions, customs, handling and route.</div>`;
  });
}

// Sample tracking lookup: this number displays a fictional shipment timeline.
const trackingForm = document.getElementById('trackingForm');
if (trackingForm) {
  trackingForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const number = document.getElementById('trackingNumber').value.trim().toUpperCase();
    const result = document.getElementById('trackingResult');
    if (number !== 'SS-2048-7391') {
      result.innerHTML = '<div class="tracking-empty"><span class="material-symbols-rounded">search_off</span><strong>No sample shipment found</strong><p>Try the sample number <b>SS-2048-7391</b>.</p></div>';
      return;
    }
    result.innerHTML = `<div class="tracking-card-top"><div><small>SHIPMENT STATUS · ${number}</small><h3>On its way</h3></div><span class="status-pill">In transit</span></div><p class="tracking-route"><span class="material-symbols-rounded">flight_takeoff</span> Miami, FL <span class="route-dash"></span><span class="material-symbols-rounded">location_on</span> Kingston, Jamaica</p><div class="tracking-progress"><div class="progress-step complete"><span class="material-symbols-rounded">inventory_2</span><strong>Order received</strong><small>Dec 16</small></div><div class="progress-step complete"><span class="material-symbols-rounded">warehouse</span><strong>Processed</strong><small>Dec 17</small></div><div class="progress-step active"><span class="material-symbols-rounded">local_shipping</span><strong>In transit</strong><small>Dec 19</small></div><div class="progress-step"><span class="material-symbols-rounded">home_pin</span><strong>Delivered</strong><small>Estimated Dec 22</small></div></div><p class="tracking-footnote"><span class="material-symbols-rounded">info</span> Tracking details shown are an interactive sample for this portfolio project.</p>`;
  });
}

// Skylo, the friendly airplane chat helper. Replies are simple front-end examples.
const chatToggle = document.getElementById('chatToggle');
const chatPanel = document.getElementById('chatPanel');
const closeChat = document.getElementById('closeChat');
const chatMessages = document.getElementById('chatMessages');
function setChatOpen(isOpen) {
  chatPanel.hidden = !isOpen;
  chatToggle.setAttribute('aria-expanded', String(isOpen));
}
function addChatMessage(message, isBot) {
  const bubble = document.createElement('div');
  bubble.className = isBot ? 'chat-bubble bot-message' : 'chat-bubble user-message';
  bubble.textContent = message;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
function getSkyReply(message) {
  const text = message.toLowerCase();
  if (text.includes('time') || text.includes('long') || text.includes('deliver')) return 'Typical delivery windows: parcels 2–5 business days, freight 5–10 business days, and ocean cargo 2–4 weeks. Routes and customs can affect timing.';
  if (text.includes('service') || text.includes('ship') || text.includes('parcel') || text.includes('freight') || text.includes('cargo')) return 'We offer parcel shipping, freight & pallets, and ocean cargo. Choose a service card to open the estimate calculator with that option selected.';
  if (text.includes('quote') || text.includes('price') || text.includes('cost')) return 'Use the Get a Free Quote button to enter your shipment type, weight and destination for an illustrative estimate.';
  if (text.includes('track')) return 'You can try the tracking preview with sample number SS-2048-7391 in the Track your package section.';
  return 'I’m Skylo! I can help with services, delivery times, sample tracking or getting a shipping estimate. What would you like to know?';
}
if (chatToggle && chatPanel) {
  chatToggle.addEventListener('click', function () { setChatOpen(chatPanel.hidden); });
  closeChat.addEventListener('click', function () { setChatOpen(false); });
  document.querySelectorAll('[data-chat]').forEach(function (button) {
    button.addEventListener('click', function () {
      const topics = { services: 'What shipping services do you offer?', delivery: 'How long does delivery take?', quote: 'How can I get a quote?' };
      const question = topics[button.dataset.chat];
      addChatMessage(question, false);
      addChatMessage(getSkyReply(question), true);
    });
  });
  document.getElementById('chatForm').addEventListener('submit', function (event) {
    event.preventDefault();
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    if (!message) return;
    addChatMessage(message, false);
    addChatMessage(getSkyReply(message), true);
    input.value = '';
  });
}

// Subtle section reveal as content enters the screen.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(function (item) { revealObserver.observe(item); });
} else {
  revealItems.forEach(function (item) { item.classList.add('is-visible'); });
}

// Slightly compact the navigation after scrolling.
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', function () {
  if (navbar) navbar.classList.toggle('navbar-compact', window.scrollY > 40);
}, { passive: true });
