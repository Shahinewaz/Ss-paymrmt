particlesJS("particles", {
  "particles": {
    "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
    "color": { "value": "#FFD700" },
    "shape": { "type": "circle" },
    "opacity": { "value": 0.5, "random": true },
    "size": { "value": 3, "random": true },
    "line_linked": { "enable": false },
    "move": { "enable": true, "speed": 1, "direction": "none", "random": false, "straight": false, "out_mode": "out" }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": { "onhover": { "enable": true, "mode": "repulse" } },
    "modes": { "repulse": { "distance": 100, "duration": 0.4 } }
  },
  "retina_detect": true
});

// Form Logic
document.getElementById('paymentForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const number = document.getElementById('number').value.trim();
  const amount = document.getElementById('amount').value.trim();
  const reference = document.getElementById('reference').value.trim();
  const customTxnId = document.getElementById('txnId').value.trim();
  const dateTime = new Date(document.getElementById('dateTime').value);

  if (!name || !number || !amount || !dateTime) {
    alert('দয়া করে নাম, নাম্বার, টাকা এবং তারিখ ও সময় দিন!');
    return;
  }

  if (!/^\d{11}$/.test(number.replace(/\D/g, ''))) {
    alert('মোবাইল নাম্বার ১১ সংখ্যার হতে হবে!');
    return;
  }

  let txnId = customTxnId || '';
  if (!txnId) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    for (let i = 0; i < 10; i++) {
      txnId += chars.charAt(Math.floor(Math.random() * chars.length));
    }
  }

  const formattedTime = dateTime.toLocaleString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).replace(' ', '').toLowerCase() + ' ' + dateTime.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
  });

  const data = {
    name,
    number,
    amount: amount.replace(/[^\d]/g, ''),
    reference,
    txnId,
    time: formattedTime
  };

  localStorage.setItem('paymentData', JSON.stringify(data));
  window.location.href = 'screenshot.html';
});

// Auto comma for amount
document.getElementById('amount').addEventListener('input', function(e) {
  let val = e.target.value.replace(/\D/g, '');
  if (val) {
    val = parseInt(val).toLocaleString('en-IN');
    e.target.value = val;
  }
});