const rupees = value => '₹' + value.toLocaleString('en-IN');

export function whatsappOrder(items) {
  if (!items.length) return null;
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const message = [
    'வணக்கம்! I would like to order from Nammalvar Eyarkaiyagam.',
    '',
    ...items.map(({ productName, size, quantity, price }, index) =>
      (index + 1) + '. ' + productName + ' — ' + size + ' × ' + quantity + ' = ' + rupees(price * quantity)),
    '',
    'Total: ' + rupees(total),
    'Please confirm availability and delivery arrangements. Thank you!',
  ].join('\n');
  return 'https://wa.me/917845980054?text=' + encodeURIComponent(message);
}
