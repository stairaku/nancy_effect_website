import { migratedFAQs } from './treatmentFAQs';

type TreatmentDetails = {
  heading?: string;
  extraDescription?: string;
  areas?: string[];
  resultImage?: string;
  resultDescription?: string;
  faqs?: { question: string; answer: string }[];
  bookingTitle?: string;
};

const photos = __STAKEHOLDER_PREVIEW__ ? import.meta.glob<string>('../assets/images/treatment_*.JPG', { eager: true, query: '?url', import: 'default' }) : {};
const questions = (topic: string) => migratedFAQs.find(group => group.topic === topic)?.items.map(([question, answer]) => ({ question, answer }));

// Add each treatment's approved content here, keyed by its existing slug.
export const treatmentDetails: Partial<Record<string, TreatmentDetails>> = __STAKEHOLDER_PREVIEW__ ? {
  neuromodulators: {
    heading: 'What Are Wrinkle Relaxing Injections?',
    extraDescription: 'By blocking nerve signals that trigger muscle contractions, neuromodulators can help smooth out the skin and create a more youthful appearance. They may also be used for concerns such as teeth grinding, jaw pain, TMJ, excessive sweating, frequent headaches and excessive oil production, subject to clinical assessment.',
    areas: ['Masseter', 'Nose', 'Lip Flip', 'Gummy Smile', 'Forehead', 'Frown Lines', 'Crow’s Feet', 'Brow Lift', 'Bunny Lines', 'Neck Bands', 'Traps'],
    resultImage: photos['../assets/images/treatment_003.JPG'],
    resultDescription: 'Targeting the right muscles relieves creasing in skin, helping to slow wrinkle progression and support skin structure without altering your natural appearance.',
    faqs: [...(questions('Wrinkle Relaxing Injections') ?? []), { question: 'How do I know if I’m a good candidate?', answer: 'Nancy will assess your goals, medical history and suitability during a consultation.' }],
    bookingTitle: 'Want a Refreshed Look or a Slimmer Profile?',
  },
  'dermal-fillers': { faqs: questions('Dermal Fillers') },
  'radiesse': {},
  'prp-prf-injections': {},
  'fat-dissolving-injections': {},
  'fotona-laser-hair-removal': { faqs: questions('Laser & Microneedling') },
  'fotona-laser-skin-treatments': { faqs: questions('Laser & Microneedling') },
  microneedling: { faqs: questions('Laser & Microneedling') },
} : {};
