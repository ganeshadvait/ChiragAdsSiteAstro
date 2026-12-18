// Content for the Design 1 colorectal-cancer pages (/newdesign/colorectal-cancer/…).
// Taken from the live /colorectal-cancer pages. Piles-only claims (24 hr discharge,
// 3-day recovery, success rate, laser) are left out on purpose: they don't apply to
// cancer care, and health-ad reviewers flag outcome claims on cancer pages.

export const variants = {
  overview: {
    path: undefined,
    title: "Colorectal Cancer Treatment in Bangalore | Design 1 | Chirag Hospitals",
    eyebrow: "Colorectal cancer care · Bengaluru",
    heading: "Colorectal cancer treatment in Bangalore",
    highlight: "cancer treatment",
    subtitle:
      "Early detection, precise diagnosis and a treatment plan built around you, from experienced colorectal surgeons and oncologists.",
    bullets: [
      "Early detection and precise diagnosis",
      "Experienced colorectal cancer specialists",
      "Surgical and medical oncologists",
      "Personalised patient-focused care",
      "Early stage endoscopic treatment",
      "Palliative care facility",
    ],
    costFirst: false,
  },
  best: {
    path: "best-colorectal-cancer-treatment-in-bangalore",
    title: "Best Colorectal Cancer Treatment in Bangalore | Design 1 | Chirag Hospitals",
    eyebrow: "Colorectal cancer care · Bengaluru",
    heading: "Best colorectal cancer treatment in Bangalore",
    highlight: "cancer treatment",
    subtitle:
      "Early detection, precise diagnosis and a treatment plan built around you, from experienced colorectal surgeons and oncologists.",
    bullets: [
      "Early detection and precise diagnosis",
      "Experienced colorectal cancer specialists",
      "Surgical and medical oncologists",
      "Personalised patient-focused care",
      "Early stage endoscopic treatment",
      "Palliative care facility",
    ],
    costFirst: false,
  },
  cost: {
    path: "colorectal-laser-treatment-cost-in-bangalore",
    title: "Colorectal Cancer Treatment Cost in Bangalore | Design 1 | Chirag Hospitals",
    eyebrow: "Treatment cost · Bengaluru",
    heading: "Affordable colorectal cancer treatment in Bangalore",
    highlight: "cancer treatment",
    subtitle:
      "Know your cost before treatment starts. Transparent pricing, insurance support and zero-interest EMI, with experienced colorectal specialists.",
    bullets: [
      "Transparent pricing, no surprises",
      "Cost explained before treatment",
      "Insurance support",
      "Zero-interest EMI through GMoney",
      "Advanced treatment options",
      "Experienced colorectal specialists",
    ],
    costFirst: true,
  },
} as const;

export type VariantKey = keyof typeof variants;

export const trustCr = [
  { value: "4.7★", label: "1,790 Google reviews", icon: "star" },
  { value: "180K+", label: "patients treated", icon: "users" },
  { value: "30+ yrs", label: "colorectal experience", icon: "award" },
  { value: "0%", label: "interest EMI", icon: "wallet" },
  { value: "NABH", label: "accredited hospital", icon: "shield" },
];

export const whatIs = {
  heading: "What Is Colon Cancer?",
  // Word for word from the live /colorectal-cancer/[slug] page.
  paragraphs: [
    "Colon and rectal cancers are more commonly diagnosed in people between the ages of 65 and 74, with a median age at diagnosis of around 68 years. However, in recent years, cases have also been increasing in younger age groups. In many Western countries, colon cancer is more common than rectal cancer. In India, rectal cancer has historically been reported more often, with men affected more frequently than women.",
    "Colorectal cancer usually begins in the innermost lining of the colon or rectum, called the mucosa. Over time, it can grow deeper into the wall through the submucosa, muscularis propria, and outermost layer known as the serosa (or surrounding tissues, depending on the location). The depth of spread, along with lymph node involvement and spread to other organs, helps determine the stage of the disease.",
  ],
  // The four layers named in the second paragraph, inside → outside, for the diagram.
  // Notes are fragments of that same paragraph; the live page doesn't describe the middle two.
  layers: [
    { name: "Mucosa", note: "Innermost lining of the colon or rectum" },
    { name: "Submucosa", note: "" },
    { name: "Muscularis propria", note: "" },
    { name: "Serosa", note: "Outermost layer (or surrounding tissues, depending on the location)" },
  ],
};

export const symptoms = [
  { title: "Blood in stool", text: "Red or dark blood in the stool, or bleeding from the rectum, should not be ignored." },
  { title: "Unexplained weight loss", text: "Losing weight without trying, often with reduced appetite or weakness." },
  { title: "Change in bowel habits", text: "Persistent constipation, diarrhoea, narrower stools, or frequent changes in bowel movements." },
  { title: "Abdominal discomfort", text: "Ongoing cramps, bloating, gas, pain, or a feeling of fullness in the abdomen." },
  { title: "Incomplete evacuation", text: "A feeling that the bowel does not empty completely after passing stool." },
  { title: "Fatigue or anaemia", text: "Constant tiredness, weakness, or low haemoglobin caused by hidden blood loss." },
];

export const treatments = [
  { title: "Surgery", text: "When appropriate, surgery is considered for tumour removal, depending on staging.", icon: "stethoscope" },
  { title: "Chemotherapy", text: "Often part of the plan to shrink tumours, or after surgery to reduce recurrence.", icon: "shield" },
  { title: "Radiation therapy", text: "Can be used before surgery for rectal cancer to shrink the tumour, or after surgery for better results.", icon: "zap" },
  { title: "Targeted / immunotherapy", text: "Chosen based on the tumour's biological make-up. May suit certain cases with metastasis.", icon: "sparkles" },
  { title: "Supportive care", text: "Nutrition counselling, pain management and emotional support through treatment.", icon: "heart" },
];

export const careJourney = [
  { when: "First visit", title: "Consultation & evaluation", text: "A colorectal specialist listens to your symptoms, reviews any reports and examines you.", icon: "stethoscope" },
  { when: "Diagnosis", title: "Tests & staging", text: "Endoscopy, imaging and pathology confirm the diagnosis and the stage of the disease.", icon: "activity" },
  { when: "Planning", title: "Your treatment plan", text: "Surgeons and oncologists agree a plan based on the stage and location, and explain it to you clearly.", icon: "file" },
  { when: "Treatment", title: "Surgery and/or therapy", text: "Minimally invasive or laparoscopic surgery, chemotherapy, radiation or targeted therapy, as advised.", icon: "hospital" },
  { when: "After", title: "Recovery & follow-up", text: "Nutrition, pain management, emotional support and regular follow-up visits.", icon: "heart" },
];

export const whyChoose = [
  { title: "Specialised team of experts", text: "Colon surgeons, medical oncologists, radiologists, pathologists, anaesthetists and critical care specialists working together.", icon: "users" },
  { title: "Comprehensive care", text: "From evaluation and diagnosis to surgery, treatment, recovery and follow-up, with a plan for your condition.", icon: "file" },
  { title: "Advanced treatment options", text: "Minimally invasive, laparoscopic and robotic-assisted surgery, chemotherapy, immunotherapy and targeted therapy when appropriate.", icon: "sparkles" },
  { title: "Patient-centred approach", text: "Clear communication, coordinated care and emotional support at every stage, for you and your family.", icon: "heart" },
  { title: "Technology & diagnostics", text: "Modern imaging, endoscopy, pathology support and surgical infrastructure for accurate staging and planning.", icon: "activity" },
  { title: "Privacy & comfort", text: "Confidential consultations and respectful care, designed for your comfort and dignity.", icon: "lock" },
];

export const crReviews = [
  { name: "Abddul", quote: "Dr. Rajasekhar is a specialist in colorectal cancer. He explained my condition clearly and discussed the treatment options in simple language. I felt comfortable asking questions and was satisfied with the care." },
  { name: "Sai", quote: "I consulted Dr. Rajasekhar for colorectal cancer treatment. He reviewed my reports carefully and suggested the right treatment plan. He is calm, patient, and supportive." },
  { name: "Kasireddy", quote: "Dr. Rajasekhar handled my colorectal cancer surgery. The procedure went well, and he monitored my recovery closely. I am thankful for his guidance during the treatment." },
  { name: "Syam", quote: "We met Dr. Rajasekhar after my diagnosis of colorectal cancer. He explained the stage of the disease and what steps were needed next. The overall treatment process was smooth." },
  { name: "Priyank", quote: "Dr. Rajasekhar is experienced in treating colorectal cancer. He answers questions clearly and makes sure the patient understands the treatment plan. I would recommend him for colorectal cancer care." },
];

export const crCost = {
  points: [
    { text: "Zero-interest EMI through GMoney", icon: "wallet" },
    { text: "Insurance support", icon: "shield" },
    { text: "No hidden charges", icon: "file" },
  ],
  factors: [
    { title: "Type of procedure", text: "Surgery, chemotherapy, radiation or a combination, as the doctors recommend." },
    { title: "Stage of the disease", text: "How far the cancer has spread changes the treatment needed." },
    { title: "Past medical condition", text: "Other health conditions can change the plan of care." },
  ],
  steps: [
    { title: "Share your reports", text: "Send your reports or symptoms on WhatsApp, or call us." },
    { title: "Meet the specialist", text: "A colorectal specialist evaluates you and recommends a plan." },
    { title: "Get a clear estimate", text: "You get the cost, insurance and EMI options explained before treatment." },
  ],
};

export const crFaqs = [
  { q: "Is colorectal cancer treatable?", a: "Early-stage colorectal cancer can be treated effectively, often with surgery and/or chemotherapy. The treatment plan depends on the stage and location of the cancer." },
  { q: "Will I need surgery?", a: "Surgery is often a part of the treatment for colorectal cancer, but it depends on the stage and type of tumour. Our specialists will discuss the options with you." },
  { q: "How soon do I need to act?", a: "If you're experiencing symptoms or have been diagnosed, we recommend getting evaluated as soon as possible to confirm staging and prevent delays in treatment." },
  { q: "What can I expect during chemotherapy?", a: "Chemotherapy is a common treatment for colorectal cancer. Side effects vary, but we give you detailed guidance on what to expect and how to manage them." },
  { q: "Can I get a second opinion?", a: "Yes, we offer second opinions to confirm treatment plans and help guide you to the best possible care." },
];

// Cost page: cost questions first, then the medical ones.
export const crCostFaqs = [
  { q: "How much does colorectal cancer treatment cost in Bangalore?", a: "It depends on the type of treatment, the stage of the disease and your overall health. After evaluation, our team gives you a clear estimate before treatment starts." },
  { q: "Are there any hidden costs?", a: "No. Chirag Global Hospitals follows transparent pricing, and all costs are discussed with you upfront." },
  { q: "Is the treatment covered by insurance?", a: "Our team helps you check your insurance coverage and guides you through the process before treatment." },
  { q: "Can I pay in instalments?", a: "Yes. Zero-interest EMI options are available through GMoney, with no processing fees." },
  ...crFaqs.slice(0, 2),
];
