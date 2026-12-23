const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', isOpen);
});

navLinks.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', false);
});

const orderForm = document.querySelector('#orderForm');
const method = document.querySelector('#method');
const locationField = document.querySelector('#locationField');
const locationInput = document.querySelector('#location');

method.addEventListener('change', () => {
  const isDelivery = method.value === 'Delivery';
  locationField.hidden = !isDelivery;
  locationInput.required = isDelivery;
});

orderForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = (id) => document.querySelector(id).value;

  let message = `Hello Kenzy Royal, I want to order:
Name: ${value('#name')}
Phone: ${value('#phone')}
Product: ${value('#product')}
Quantity: ${value('#quantity')}
Method: ${method.value}`;

  if (method.value === 'Delivery') message += `\nLocation: ${locationInput.value}`;
  if (value('#notes')) message += `\nNotes: ${value('#notes')}`;

  window.open(`https://wa.me/233244938206?text=${encodeURIComponent(message)}`, '_blank');
});