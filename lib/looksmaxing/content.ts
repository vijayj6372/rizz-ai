/** Shared violet-to-magenta capsule CTA treatment used on /looksmaxing and /looksmaxing/onboarding */
export const LOOKSMAX_VIOLET_PILL_STYLE =
  "rounded-full border-[1.5px] border-white/65 bg-[linear-gradient(96deg,#5618FE_0%,#8510FF_52%,#B620FF_100%)] font-semibold text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)] transition-[filter,transform,border-color] duration-150 hover:border-white/90 hover:brightness-110 active:scale-[0.985] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export const LOOKSMAX_FAQS = [
  {
    id: "what-is-looksmaxing",
    q: "What is looksmaxing?",
    a: "Looksmaxing is the informal practice of improving how you present yourself. People usually mean grooming, skincare, fitness, clothing, posture, and better photos. It is not a medical treatment, and there is no single official scale.",
  },
  {
    id: "how-analyzer-works",
    q: "How does the face analyzer work?",
    a: "You choose a profile, add a front-facing photo, and the page builds a look profile in your browser. It assigns an overall score, a few feature notes, and short grooming ideas. The same photo can produce a different profile if you run it again, because this tool does not measure facial landmarks.",
  },
  {
    id: "is-it-free",
    q: "Is RizzAI Looksmaxing free?",
    a: "Yes. The looksmaxing face profile, feature notes, and improvement tips are free. There is no account, subscription, premium tier, or payment step.",
  },
  {
    id: "good-photo",
    q: "How should I take a good photograph?",
    a: "Face the camera, use even daylight or a soft lamp, and keep your whole face in frame from forehead to chin. Avoid blur, beauty filters, and extreme angles. A simple phone photo is enough.",
  },
  {
    id: "accuracy",
    q: "How accurate is the face analysis?",
    a: "Treat it as a playful profile, not a scientific attractiveness test. The page does not detect bone structure or compute symmetry from landmarks. Lighting, lens, and angle would change a real measurement, and this generator is not calibrated against a population study.",
  },
  {
    id: "photos-stored",
    q: "Are my photos stored?",
    a: "The photo is read in your browser to show a preview and build the profile. It is not uploaded to a RizzAI server for scoring. If you save a result, only the scores, feature labels, and tip titles are written to local storage on your device. The image itself is not saved there. Sharing sends the score text and site link, not the photo.",
  },
  {
    id: "improve-naturally",
    q: "Can I improve my appearance naturally?",
    a: "Yes, within ordinary limits. Sleep, sunscreen, a basic skincare routine, a haircut that fits your face, clothes that fit, and regular movement change how you look in photos more reliably than extreme hacks. None of this guarantees a specific score.",
  },
  {
    id: "symmetry",
    q: "Does facial symmetry determine attractiveness?",
    a: "Symmetry is one thing people notice, but it does not decide attractiveness by itself. Expression, grooming, health, style, and the photo all matter. A single symmetry number would also be a poor summary of a person.",
  },
] as const;

export const IMPROVEMENT_GUIDES = [
  {
    title: "Hairstyle and grooming",
    detail: "Ask for a cut that follows your face shape and hair density. Keep the neckline and brows tidy, and match the style to hair you can maintain between appointments.",
  },
  {
    title: "Skincare basics",
    detail: "Cleanse, moisturise, and use SPF in the morning. Add one active at a time if you want to treat acne or texture, and stop if your skin becomes irritated.",
  },
  {
    title: "Facial hair and beard styling",
    detail: "If you grow facial hair, keep the cheek and neck lines even. A short, shaped beard can frame the jaw. A clean shave is just as valid when the growth is patchy.",
  },
  {
    title: "Personal hygiene",
    detail: "Shower, brush and floss, trim nails, and wear clean clothes. These basics change first impressions more than any filter.",
  },
  {
    title: "Fitness and general wellness",
    detail: "Strength training, walking, protein, and enough sleep support posture and facial fullness over months. Avoid extreme diets and unproven jaw exercises.",
  },
  {
    title: "Clothing and personal style",
    detail: "Fit matters more than logos. Choose shoulder seams that sit on the shoulder, trousers that break cleanly, and colors that repeat across an outfit.",
  },
  {
    title: "Photography and presentation",
    detail: "Stand near a window, hold the phone at eye level, and take several frames. A relaxed expression and a simple background usually photograph better than a heavy filter.",
  },
] as const;

export const RELATED_TOOLS = [
  { href: "/upload-screenshot", label: "AI Wingman", detail: "Reply ideas from a chat screenshot." },
  { href: "/pickup-line", label: "Pickup lines", detail: "Short openers you can edit before you send them." },
  { href: "/lovetest", label: "Love test", detail: "A name compatibility game for two people." },
  { href: "/looksmaxing/tips", label: "Glow-up notes", detail: "Longer practical notes on grooming and style." },
  { href: "/roast-my-selfie", label: "Roast my selfie", detail: "A playful take on a photo." },
  { href: "/hot-or-not", label: "Hot or not", detail: "A head-to-head photo game." },
] as const;
