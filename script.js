const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

const tabs = document.querySelectorAll('.tab');
const orderForm = document.getElementById('orderForm');
const requestForm = document.getElementById('requestForm');
const result = document.getElementById('formResult');
const resultText = document.getElementById('resultText');
const output = document.getElementById('messageOutput');
let activeForm = orderForm;

tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(item => item.classList.toggle('active', item === tab));
  orderForm.classList.toggle('active', tab.dataset.panel === 'orderPanel');
  requestForm.classList.toggle('active', tab.dataset.panel === 'requestPanel');
  activeForm = tab.dataset.panel === 'orderPanel' ? orderForm : requestForm;
  result.hidden = true;
}));

function showMessage(message, description) {
  output.value = message;
  resultText.textContent = description;
  orderForm.classList.remove('active');
  requestForm.classList.remove('active');
  result.hidden = false;
  result.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

orderForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!orderForm.reportValidity()) return;
  const data = new FormData(orderForm);
  const message = `HASHAN LIQUIDS — NEW ORDER\n\nName: ${data.get('name')}\nPhone: ${data.get('phone')}\nAddress: ${data.get('address')}\nProduct: ${data.get('product')}\nQuantity: ${data.get('quantity')}\nPreferred contact: ${data.get('contact')}\nAdditional details: ${data.get('details') || 'None'}\n\nSent from the Hashan Liquids website.`;
  showMessage(message, 'Your order details have been prepared. Copy the message below and send it to the shop.');
});

requestForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!requestForm.reportValidity()) return;
  const data = new FormData(requestForm);
  const message = `HASHAN LIQUIDS — PRODUCT REQUEST\n\nName: ${data.get('name') || 'Not provided'}\nRequested product: ${data.get('request')}\nMore details: ${data.get('details') || 'None'}\n\nSent from the Hashan Liquids website.`;
  showMessage(message, 'Thanks for sharing your idea! Copy the suggestion below and send it to the shop.');
});

document.getElementById('copyMessage').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    document.getElementById('copyMessage').textContent = 'Copied ✓';
  } catch {
    output.select();
    document.execCommand('copy');
    document.getElementById('copyMessage').textContent = 'Copied ✓';
  }
});
document.getElementById('backToForm').addEventListener('click', () => {
  result.hidden = true;
  activeForm.classList.add('active');
});


// Shop WhatsApp contact (Sri Lanka country code +94)
const SHOP_WHATSAPP = '94777541808';
document.getElementById('sendWhatsApp').addEventListener('click', () => {
  const whatsappUrl = `https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(output.value)}`;
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
});
