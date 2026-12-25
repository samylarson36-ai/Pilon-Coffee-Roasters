/* Edit these values only. Everything else works automatically. */
window.SITE = {
  brand: 'Pilon Coffee Roasters',
  formEndpoint: 'https://formspree.io/f/myewbejj',
  whatsapp: '237655181762',
  waMessage: 'Hello Pilon, I would like to order coffee.',
  calendly: '',
  bookTitle: 'Book a free tasting call', duration: 20,
  hours: ['09:00','09:30','10:00','10:30','11:00','11:30','14:00','14:30','15:00','15:30'],
  daysOff: [0, 6],
  currency: '$',
  subDiscount: 0.1,
  frequencies: [['once','One-time purchase'],['weekly','Every week (save 10%)'],['biweekly','Every 2 weeks (save 10%)'],['monthly','Every month (save 10%)']],
  products: {
    starter: { name: 'Starter bag', price: 17, note: 'One 250 g bag, your choice of roast' },
    choice:  { name: "Roaster's Choice trio", price: 46, note: 'Three 250 g bags picked by our roasters' },
    office:  { name: 'Office pack', price: 84, note: 'Six 250 g bags, ground to your machine' }
  },
  payLinks: { starter: '', choice: '', office: '' }  // paste Flutterwave / Stripe / PayPal links per product
};
