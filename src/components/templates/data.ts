// Shared content for the ad landing-page templates (/newdesign designs and the aurora pages).
// Every claim here already appears on the live pages; keep it that way. Health ads are
// reviewed by Google/Meta, and a figure that can't be backed up is a compliance risk.

export const facts = {
  years: "30+",
  patients: "180K+",
  successRate: "99.5%",
  discharge: "24 hr",
  recovery: "3 Days",
  procedureTime: "30 min",
  rating: "4.7",
  reviewCount: "1,790",
  startingPrice: "₹50,000",
  address: "103, 6th Cross Rd, Dollar Layout, BTM 2nd Stage, Bengaluru, Karnataka 560076",
  mapsUrl: "https://maps.app.goo.gl/3ox9s9tsJ9rD9tmu7",
  reviewsUrl:
    "https://www.google.com/maps/place/Chirag+Global+Hospital/@12.9059178,77.6037368,17z/data=!4m8!3m7!1s0x3bae150e6550b135:0xa07798be317297a5!8m2!3d12.9059178!4d77.6037368!9m1!1b1!16s%2Fg%2F11q4j4m7pw",
};

export const doctors = [
  {
    name: "Dr. Rajasekhar M R",
    role: "Chairman, Chief Colorectal Surgeon & Proctologist",
    qualification: "MBBS, MS General Surgeon",
    experience: "30+ Years",
    img: "/doctorchiragcard.avif",
    cutout: "/templates/dr-rajasekhar.webp",
  },
  {
    name: "Dr. Shreedevi KN",
    role: "Head Colorectal Surgery & Proctology",
    qualification: "MBBS, MS General Surgery, FSGE",
    experience: "12 Years",
    img: "/doctorshreedevicard.avif",
    cutout: "/templates/dr-shreedevi.webp",
  },
  {
    name: "Dr. Jyotsna Vemulapalli",
    role: "Colorectal Surgeon & Proctologist",
    qualification: "MBBS, MS General Surgery",
    experience: "4 Years",
    img: "/doctorjyotsnacard.avif",
    cutout: "/templates/dr-jyotsna.webp",
  },
];

// More proctology specialists from the live /colorectal-cancer page. Kept separate so pages that
// show exactly three doctors (3-column grids) are unchanged; Design 1 lists doctors + moreDoctors.
// Hidden for now (same as the shared doctors component): remove a name to show that card again.
export const HIDDEN_DOCTORS = ["Prithvija", "Suchitra"];
const allMoreDoctors = [
  {
    name: "Dr. Prithvija Chakravarthy",
    role: "Proctologist",
    qualification: "BAMS, MD (Ayu), YIC (Yoga – SVYASA)",
    experience: "10 Years",
    img: "/doctorprithvicard.avif",
    cutout: "/templates/dr-prithvija.webp",
  },
  {
    name: "Dr. Suchitra N Adiga",
    role: "Proctologist",
    qualification: "BAMS, MS (Ayu)",
    experience: "8 Years",
    img: "/doctorsuchithracard.avif",
    cutout: "/templates/dr-suchitra.webp",
  },
];
export const moreDoctors = allMoreDoctors.filter((d) => !HIDDEN_DOCTORS.some((n) => d.name.includes(n)));

// Real Google reviews, already used on /piles/best-piles-laser-treatment-in-bangalore.
// `quote` is a verbatim excerpt for short layouts; `text` is the full review.
export const reviews = [
  {
    name: "Kasireddy",
    quote:
      "I had piles issues for the last 2 years. even though I got surgery before, the problem came back again. Rajasekhar sir did surgery on me 4 months back. till now, no problem.",
    text: "I had piles issues for the last 2 years. even though I got surgery before, the problem came back again. Rajasekhar sir did surgery on me 4 months back. till now, no problem. treatment is good. fees are high but very good doctors. If treatment is more important than anything else, everyone should visit this hospital for piles and fistula problems.",
  },
  {
    name: "Sai",
    quote:
      "Dr. Rajasekar treated me for piles and he made sure I was comfortable. The staff in the hospital were very cooperative and soft spoken. They ensured I am prepared for the entire treatment.",
    text: "I had a wonderful experience with Dr. Rajasekhar sir and his team a wonderful surgeons at Chirag hospital. His entire team is always helpful and kind. Dr. Rajasekar treated me for piles and he made sure I was comfortable. The staff in the hospital were very cooperative and soft spoken. They ensured I am prepared for the entire treatment. Dr. rajasekhar sir is friendly and approachable at any time in case of need. I feel much better and happy that I chose Dr. rajasekar sir to do my piles treatment. I would highly recommend anyone who wants to undergo piles treatment without undergoing any surgery.",
  },
  {
    name: "Syam",
    quote:
      "During my consultation they gave me clarity about my problem… By 1 week I was my pain was reduced a lot. It’s been 3 weeks now post-consultation and I am doing absolutely fine.",
    text: "I am a software employee and had piles from last 7 months. I visited chirag hospital a month before to get treated for piles. And I am glad that I met very good doctors in chirag hospital,they are very friendly doctors. During my consultation they gave me clarity about my problem and the asked me to take few medicines and some precautions in terms of food and do. yogas.. By 1 week I was my pain was reduced a lot. It’s been 3 weeks now post-consultation and I am doing absolutely fine with few medications left. A very good doctors and a caring staff, highly recommend.",
  },
  {
    name: "Abddul",
    quote:
      "Dr Rajasekhar and his staff are amazing. They are friendly, attentive, caring, patient and helpful… I would highly recommend chirag hospital for piles laser treatment.",
    text: "Dr Rajasekhar and his staff are amazing. They are friendly, attentive, caring, patient and helpful. I’ve had a multitude of piles surgery have been done by Dr Rajasekhar & Dr. Pruthvija and his staff. When I called with concerns about the hospital’s billing system, they made sure it was smooth and quick. I would highly recommend chirag hospital for piles laser treatment.",
  },
];

export const faqs = [
  {
    q: "Is laser treatment for piles painful?",
    a: "Laser treatment is minimally invasive, so most patients have much less pain and bleeding than with conventional surgery. It is done under anaesthesia, and there are no large cuts or stitches.",
  },
  {
    q: "How long does the procedure and recovery take?",
    a: "The laser procedure takes about 30 minutes. Most patients are discharged within 24 hours and return to routine activities in about 3 days. Your doctor will guide you based on your condition.",
  },
  {
    q: "How much does piles treatment cost?",
    a: "Packages start from ₹50,000. The exact cost depends on the type of procedure, the grade of piles and your health condition. Zero-interest EMI is available through GMoney, and we help with insurance.",
  },
  {
    q: "When should I see a doctor for piles?",
    a: "See a doctor if bleeding, pain, itching or a lump near the anus continues for more than a few days, or keeps coming back. Early treatment is simpler and recovery is faster.",
  },
  {
    q: "Can I consult a female doctor?",
    a: "Yes. Women can consult our experienced female colorectal specialists, including Dr. Shreedevi KN and Dr. Jyotsna Vemulapalli, in a private and respectful setting.",
  },
  {
    q: "Is my information kept private?",
    a: "Yes. Your consultation, reports and treatment details are confidential. You can start with a private WhatsApp chat before visiting.",
  },
];

/** WhatsApp link with a custom first message. Same number as WHATSAPP_URL. */
export const whatsappWith = (message: string) =>
  `https://wa.me/918065916422?text=${encodeURIComponent(message)}`;

// ─── Section content shared by all five designs ──────────────────────────────
// Every template renders ALL of these sections, in the SAME order, so the five
// designs can be A/B tested on design alone:
//  1 Hero · 2 Trust strip · 3 Why laser · 4 Doctors · 5 Journey · 6 Laser vs conventional
//  7 Myths vs facts · 8 Reviews · 9 Cost & EMI · 10 Symptom check · 11 Privacy & female doctors
//  12 Location · 13 FAQ · 14 Final CTA

export const hero = {
  eyebrow: "Laser piles treatment · Bengaluru",
  title: "Laser piles treatment by a 30-year colorectal specialist",
  subtitle:
    "A 30-minute laser procedure: no cuts, no stitches, and most patients go home within 24 hours.",
  bullets: ["No cuts, no stitches", "Less pain, less bleeding", "Home within 24 hours", "Back to routine in about 3 days"],
};

export const trust = [
  { value: `${facts.rating}★`, label: `${facts.reviewCount} Google reviews`, icon: "star" },
  { value: facts.patients, label: "patients treated", icon: "users" },
  { value: facts.successRate, label: "success rate", icon: "activity" },
  { value: `${facts.years} yrs`, label: "colorectal experience", icon: "award" },
  { value: "NABH", label: "accredited hospital", icon: "shield" },
];

export const benefits = [
  { title: "No cuts, no stitches", text: "Laser treats piles from inside, without large wounds.", icon: "bandage" },
  { title: "About 30 minutes", text: "A short daycare procedure under anaesthesia.", icon: "clock" },
  { title: "Home within 24 hours", text: "Most patients are discharged the same or next day.", icon: "home" },
  { title: "Back to routine in ~3 days", text: "Less pain and bleeding means a faster return to work.", icon: "briefcase" },
];

export const journey = [
  { when: "Day 0", title: "Consultation & diagnosis", text: "A colorectal specialist examines you, confirms the grade of piles and explains your options and cost.", icon: "stethoscope" },
  { when: "Treatment day", title: "30-minute laser procedure", text: "Done under anaesthesia. Laser shrinks the piles from inside: no large cuts and no stitches.", icon: "zap" },
  { when: "Within 24 hours", title: "Go home", text: "Most patients are discharged the same or next day, with clear care instructions.", icon: "home" },
  { when: "About day 3", title: "Back to your routine", text: "With less pain and bleeding than conventional surgery, most people return to work quickly.", icon: "briefcase" },
  { when: "After", title: "Follow-up care", text: "Our team checks your recovery and guides you on diet and habits for a smooth recovery.", icon: "heart" },
];

// Qualitative only: piles-specific figures beyond these are not published on the site.
export const comparison = [
  { label: "Procedure", laser: "About 30 minutes", surgery: "Longer operation" },
  { label: "Cuts & stitches", laser: "No large cuts, no stitches", surgery: "Larger wounds" },
  { label: "Pain & bleeding", laser: "Less", surgery: "More" },
  { label: "Hospital stay", laser: "Home within 24 hours", surgery: "Usually longer" },
  { label: "Back to routine", laser: "About 3 days", surgery: "Usually longer" },
  { label: "Wound care", laser: "Minimal dressing", surgery: "More dressing care" },
];

export const myths = [
  { myth: "Piles always need a big operation.", fact: "Not always. Early piles can often be managed with medicines and diet. When a procedure is needed, laser avoids large cuts." },
  { myth: "Treatment is very painful.", fact: "Laser is minimally invasive and done under anaesthesia. Most patients have much less pain and bleeding than with conventional surgery." },
  { myth: "I'll need weeks off work.", fact: "Most patients go home within 24 hours and are back to routine in about 3 days." },
];

export const cost = {
  points: ["Zero-interest EMI through GMoney", "Insurance support", "No hidden charges"],
  pointIcons: ["wallet", "shield", "file"],
  factors: [
    { title: "Type of procedure", text: "Laser, DGHAL, or another approach the doctor recommends." },
    { title: "Grade of piles", text: "Early-stage piles usually need simpler treatment." },
    { title: "Your health condition", text: "Other conditions can change the plan of care." },
  ],
  steps: [
    { title: "Message us", text: "Tell us your symptoms on WhatsApp, or call." },
    { title: "Meet the specialist", text: "A colorectal doctor examines you and recommends the right treatment." },
    { title: "Get a clear quote", text: "You get the exact cost and EMI options explained before treatment." },
  ],
};

export const privacy = [
  { title: "Completely confidential", text: "Your consultation, reports and treatment details stay private.", icon: "lock" },
  { title: "Female doctors available", text: "Consult an experienced female colorectal specialist if you prefer.", icon: "user" },
  { title: "Start with a private chat", text: "Ask your questions on WhatsApp before you visit. No phone call needed.", icon: "message" },
];

export const femaleDoctors = doctors.filter((d) => /Shreedevi|Jyotsna/.test(d.name));

export const symptomQuestions = [
  { id: "symptom", label: "What are you noticing most?", options: ["Bleeding", "Pain or discomfort", "Itching or irritation", "A lump near the anus"] },
  { id: "duration", label: "How long has it been going on?", options: ["Less than a week", "1–4 weeks", "More than a month", "It keeps coming back"] },
  { id: "doctor", label: "Who would you prefer to consult?", options: ["Female doctor", "Male doctor", "No preference"] },
];
