// Transcribed from the previous site. Confirm contact details and hours before launch.
const email = 'nancysmedicalaesthetics@gmail.com';

export const clinicContact = {
  name: 'Nurse Nancy Medical Aesthetics',
  address: '555 6th St, Unit 240, New Westminster, BC V3L 5H1',
  phoneDisplay: '604-833-9560',
  phoneHref: 'tel:+16048339560',
  email,
  emailHref: `mailto:${email}`,
  instagramHandle: '@nurseinjectornancy',
  instagramUrl: 'https://www.instagram.com/nurseinjectornancy/',
  hours: 'Monday–Friday, 10:00 AM–5:00 PM',
} as const;

export const clinicDirections = {
  driving: 'Park for free on Level P2 of Westminster Centre. From the P2 entrance, turn left into the hallway to find Unit 240.',
  transit: 'Once inside Westminster Centre, take the escalator by London Drugs or the elevator by Starbucks up to Floor 2 (P2). Turn left into the hallway to find Unit 240.',
} as const;
