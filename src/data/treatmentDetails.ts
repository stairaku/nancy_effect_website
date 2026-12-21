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
    resultImage: photos['../assets/images/src/assets/images/treatment_007.JPG'],
    resultDescription: 'PRP works wonders naturally. These transformative injections tap into your body’s own regenerative abilities to smooth scars, tighten skin, stimulate hair growth, and rejuvenate your natural glow.',
    faqs: [...(questions('PRP PRF Injections')?? [])],
    bookingTitle: 'Want to unlock your skin\'s own healing power?',
  },
  'fat-dissolving-injections': {
    heading:'What is Lipodissolve?',
    extraDescription: 'Lipodissolve is an injectable fat-reduction treatment composed of a blend of phosphatidylcholine and deoxycholate, used to dissolve localized fat deposits and refine contours in targeted areas of the body. It works gradually to break down fat cell membranes and naturally eliminate them through the body\'s metabolic processes over time.',
    areas: ['Double Chin', 'Upper arms', 'Tummy', 'Inner thighs', 'Back', 'Bra fat'],
    resultImage: photos['../assets/images/src/assets/images/treatment_007.JPG'],
    resultDescription: '',
    faqs: [... (questions('Lipodissolve')?? [])],
    bookingTitle: 'Ready to say goodbye to stubborn spots?',
  },
  'fotona-laser-skin-treatments': {
    heading: 'What are Laser Skin Treatments?',
    extraDescription: 'Laser skin treatments with the Fotona represent the pinnacle of dual-wavelength laser technology (Er:YAG and Nd:YAG), offering non-invasive solutions for skin tightening, resurfacing, and even hair restoration. Unlike single-purpose lasers, Fotona systems are highly versatile, allowing for precise treatments that can target both the deep foundations of the skin and the superficial surface layers. At Nancy’s Medical Aesthetics, we offer a specialized suite of Fotona treatments designed to address specific aesthetic concerns.',
    areas: ['Advanced 5D Laser Facelift', 'Fotona4D®', 'Intraoral Nasolabial Folds Tightening', 'Tightsculpting® for Body', 'Tightsculpting® for Chin', 'SmoothEye®', 'VectorLift®', 'Micro Laser Peel', 'Deep Fractional', 'HAIRestart®', 'Benign Lesion Removal', 'Vascular Lesion Removal'],
    resultImage: photos['../assets/images/src/assets/images/treatment_007.JPG'],
    resultDescription: 'These results showcase the multi-dimensional impact of Fotona4D®, which works from the inside out to lift sagging skin, smooth deep wrinkles, and restore a youthful glow—all without a single needle.',
    faqs: [... (questions('Laser & Microneedling') ?? []),
    {question: 'What makes Fotona lasers different from other laser treatments?', answer: 'Fotona is a high-performance system that uses a dual-wavelength technology (Er:YAG and Nd:YAG). This allows us to treat multiple layers of the skin simultaneously. Unlike many lasers that only target the surface, Fotona can treat the deep connective structures and even the inside of the mouth (as seen in the Fotona4D®) to provide a more comprehensive lift and rejuvenation.'},
    {question: 'How does Fotona compare to IPL (Intense Pulsed Light)?', answer: 'While both use light energy, they serve different purposes. IPL uses a broad spectrum of light, making it suitable for surface issues like sunspots and redness. However, it lacks the depth required to tighten skin or treat deep scars. Fotona is a focused laser that can penetrate much deeper. It offers more precision for structural changes like lifting and is generally safer for a wider range of skin tones compared to the broad-spectrum heat of IPL.'},
    {question: 'Does the treatment hurt?', answer: 'Most Fotona treatments are very well-tolerated. Patients usually feel a sensation of gradual warmth and a light snapping or tingling on the skin. For more aggressive resurfacing treatments, a topical numbing cream can be applied to ensure the procedure remains comfortable throughout the session.'},
    {question: 'How many sessions will I need to see results?', answer: 'For treatments like Fotona4D or SmoothEye, an initial series of 3 to 4 sessions is typically recommended, spaced about 4 to 6 weeks apart. For HAIRestart, a series of 6 sessions is common. While an immediate glow may be visible after one session, collagen takes time to grow, so the best results usually appear 2 to 3 months after the final treatment.'},
    {question: 'Is there any downtime after Fotona?', answer: 'Yes, but downtime is generally on the lower end. You may experience 2 to 3 days of redness and mild flaking, similar to a light sunburn. Most patients return to work and normal social activities the following day.'},
    {question: 'Is Fotona safe for darker skin tones?', answer: 'Yes. Because the specific wavelengths used in Fotona have a lower absorption rate in melanin compared to other lasers, it is much safer for individuals with olive or darker skin tones. It provides deep tightening and hair regrowth benefits without the high risk of pigment changes often associated with older laser technologies.'},
    {question: 'How long do Fotona laser results last?', answer: 'Because Fotona stimulates the body’s natural collagen and hair growth, the results are long-lasting. For skin tightening, results typically last 9 to 12 months. A single maintenance session once a year is recommended to keep collagen levels high and combat the natural aging process.'}],
  },
  'fotona-laser-hair-removal': { faqs: questions('Laser & Microneedling') },
  microneedling: {
    heading: 'What is Microneedling?',
    extraDescription: `Microneedling is a minimally invasive skin-rejuvenation procedure that involves using a device equipped with tiny, sterile needles to create controlled "micro-injuries" on the skin's surface. These precise punctures trigger the body’s natural healing response, stimulating the production of collagen and elastin. As the skin repairs itself, it becomes firmer, smoother, and more even-toned.

    At Nancy’s Medical Aesthetics, we utilize the Dermapen® 4 (DP4), which is widely considered the most advanced device on the market. It is the only Health Canada-approved microneedling device recognized as the fastest and deepest medical-grade system available today.`,
    areas: ['Uneven Texture', 'Fine Lines & Wrinkles', 'Acne Scarring', 'Enlarged Pores', 'Sun Damage', 'Hyperpigmentation & Dark Spots'],
    resultImage: photos['../assets/images/src/assets/images/microneedling-treatment.JPG'],
    resultDescription: 'Microneedling gradually transforms your skin with visible improvements in texture, firmness, and clarity. Most clients notice brighter, smoother results after just one treatment, with optimal outcomes in a series of 3–6 sessions. Adding Platelet-Rich-Plasma (PRP) to your Microneedling session speeds up the healing process and stimulates skin renewal by enhancing collagen and elastin production.',
    faqs: [... (questions('Laser & Microneedling')?? []),
    {question: 'What makes the Dermapen® 4 (DP4) different?', answer: 'The DP4 is the only Health Canada-approved microneedling device recognized as the fastest and deepest medical-grade system available. Its patented technology delivers up to 1,920 puncture channels per second and can reach depths of up to 3.0 mm, allowing it to treat everything from fine lines to deep acne scars with greater precision and less downtime than traditional rollers.'},
    {question: 'Does microneedling hurt?', answer: 'Because the DP4 uses ultra-fine needles and a high-speed motor, the treatment is much more comfortable than older methods. A topical numbing cream is often applied to ensure you feel minimal discomfort.'},
    {question: 'How long until I see results from microneedling?', answer: 'You may notice a "glow" or improved skin brightness within just a few days. However, because collagen remodeling is a biological process, the most significant improvements in skin firmness and scar reduction typically appear 4 to 6 weeks after treatment. Results continue to build with each subsequent session.'},
    {question: 'How many microneedling sessions will I need?', answer: 'For general skin rejuvenation, a series of 3 to 4 treatments is usually recommended. If you are targeting deeper concerns like acne scarring or stretch marks, you may require 5 to 6 sessions. Treatments are typically spaced about 4 to 6 weeks apart to allow the skin to fully regenerate.'},
    {question: 'What is the downtime or recovery like?', answer: `Downtime is minimal. Immediately after, your skin will look and feel like a mild sunburn (redness and tightness).

    Day 1-2: Redness begins to fade.

    Day 3-5: You may experience light flaking as the old skin sheds. Most people return to their normal routine the next day, though we recommend skipping heavy exercise and makeup for the first 24–48 hours.`},
    {question: 'Is microneedling safe for all skin types?', answer: 'Yes! Unlike many laser treatments that use heat and can cause pigmentation issues in darker skin, microneedling is a mechanical process. It is generally safe for all skin tones and carries a very low risk of post-inflammatory hyperpigmentation.'},
    {question: 'Who should avoid microneedling?', answer: `While safe for most, microneedling is not recommended for those who:

    - Have active skin infections, cold sores, or cystic acne in the treatment area.

    - Are pregnant or breastfeeding.

    - Have a history of keloid (raised) scarring.

    - Have used Accutane within the last 6 months.`},]
  },
} : {};
