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
  'dermal-fillers': {
    heading: 'What are Fillers?',
    extraDescription: 'Dermal fillers are a cosmetic treatment that restores fullness in your face when your skin begins to sag with aging.  Different types of dermal fillers that are offered contain hyaluronic acid and calcium hydroxylapatite microspheres (Radiesse). The treatment is minimally invasive, and provides immediate results with little downtime, with possible swelling and bruising on the area. Depending on the area treated, a different type of filler will be used.',
    areas:['Lips', 'Cheeks', 'Tear Trough/Undereye', 'Jawline', 'Chin', 'Temples', 'Dissolving'],
    resultImage: photos['../assets/images/src/assets/images/treatment_002.JPG'],
    resultDescription: 'Whether you’re going for a more contoured look, fuller lips, or smoother lines, hyaluronic acid dermal filler is used to enhance, contour, and define. Fine lines and wrinkles will appear softer, volume loss improved, and asymmetries refined.',
    faqs: [...(questions('Dermal Fillers')?? []), {question: 'What are fillers and how do they work?', answer: 'Dermal fillers are injectable treatments that restore volume, smooth lines, and enhance your natural contours. At Nancy’s Medical Aesthetics, we use premium fillers to subtly lift and define for plumper lips, sculpted cheeks, and an under-eye refresh.'},
    {question: 'What areas can be treated with fillers?', answer:'We use dermal fillers to enhance lips, cheeks, jawlines, chins, smile lines, under eyes, temples, and more. Whether you want to soften, sculpt, or subtly tweak, Nancy is able to tailor every treatment to you.'},
    {question: 'How much do fillers cost in Vancouver', answer: 'Dermal filler pricing in Vancouver varies based on the area treated and the type of filler used. At Nancy’s Medical Aesthetics in Vancouver, filler treatments start at $650 for a full syringe.'},
    {question: 'Are dermal fillers safe?', answer: 'When administered by licensed professionals like Nurse Nancy, dermal fillers are safe. For your safety, Nancy has a nurse practitioner on-site in the event of an emergency.'},
    {question: 'How many syringes do I need?', answer: 'It depends on your overall aesthetic goals. You can book a consultation first and Nancy can then recommend the amount of syringes needed to achieve the look you want, before your treatment.'},
    {question: 'How long do dermal fillers results last?', answer: 'Depending on the type of filler and treatment area, results can last 6 to 18 months. Regular touch-ups keep things looking effortless and natural, never overfilled.'},
    {question: 'I have gotten filled by another provider before. Can I still get fillers?', answer: 'Most likely. Nancy will assess you in-person and will recommend a treatment plan, including dissolving if needed.'}],
    bookingTitle: 'Interested in Restoring Facial Volume?',
  },
  'radiesse': {
    heading: 'What is Radiesse?',
    extraDescription: 'Radiesse is an injectable dermal filler and biostimulator composed of calcium hydroxylapatite (CaHA) microspheres, used to provide immediate lift and long-term structural support in the skin. It works instantly to add volume while simultaneously triggering your body’s natural production of collagen and elastin for lasting rejuvenation.',
    areas:['Jawline', 'Cheeks', 'Chin', 'Midface'],
    resultImage: photos['../assets/images/src/assets/images/treatment_002.JPG'],
    resultDescription: 'The beauty of Radiesse is that results unfold gradually as new collagen forms. Over time, the CaHA microspheres act as a scaffold, encouraging your body to build a network of new collagen and elastin. Eventually, your body metabolizes the gel and the microspheres, leaving behind your own natural collagen structure to maintain the results.',
    faqs: [...(questions('Radiesse')?? [])],
    bookingTitle: 'Looking for a longer-lasting lift?',
  },
  'prp-prf-injections': {
    heading: 'What is PRP Therapy?',
    extraDescription: 'Platelet-Rich Plasma (PRP) is a minimally invasive treatment that uses your body’s own healing properties without medications or surgery. PRP involves injecting concentrated platelets and plasma from your own blood into the injured area. Platelets and plasma are rich in growth factors and proteins that help stimulate tissue repair, reduce inflammation, and support collagen production.',
    areas:['Face','Neck', 'Nasolabial Folds', 'Tear Trough/Undereyes', 'Hair Regrowth'],
    resultDescription: 'PRP works wonders naturally. These transformative injections tap into your body’s own regenerative abilities to smooth scars, tighten skin, stimulate hair growth, and rejuvenate your natural glow.',
    faqs: [...(questions('PRP PRF Injections')?? [])],
    bookingTitle: 'Want to unlock your skin\'s own healing power?',
  },
  'fat-dissolving-injections': {},
  'fotona-laser-hair-removal': { faqs: questions('Laser & Microneedling') },
  'fotona-laser-skin-treatments': { faqs: questions('Laser & Microneedling') },
  microneedling: { faqs: questions('Laser & Microneedling') },
} : {};
