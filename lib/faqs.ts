/**
 * Common buyer questions, shown on each product page and given to search engines.
 * Every answer uses only figures already confirmed on that product page: keep them in step.
 */
export type Faq = { q: string; a: string };

export const FAQS: Record<string, Faq[]> = {
  "upvc-windows-doors": [
    {
      q: "Which uPVC window and door types do you make?",
      a: "We make sliding (2 track, 2.5 track and 3 track), casement that opens in or out, tilt & turn, slide & fold, villa windows and internal doors.",
    },
    {
      q: "How much outside noise do the windows cut?",
      a: "The multi-chamber profile cuts noise by up to 35–40 dB. Toughened and double glazing options are available too.",
    },
    {
      q: "What warranty do SBM Gold uPVC windows have?",
      a: "The product warranty is 20 years. The PEGO hardware has its own 10-year warranty.",
    },
    {
      q: "Do uPVC windows suit the monsoon in North Bengal?",
      a: "Yes. uPVC is termite proof and rust proof, and it does not warp or rot in humid weather.",
    },
  ],
  "upvc-profiles": [
    {
      q: "How are the profiles sold?",
      a: "We sell uPVC profiles per kg, directly to fabricators and dealers, from our Fulbari plant near Siliguri.",
    },
    {
      q: "How many profiles are in the range?",
      a: "There are 32 profiles in all: a full sliding system in 2 track, 2.5 track and 3 track, and a 60 mm casement system.",
    },
    {
      q: "Which finishes can I order?",
      a: "White, full body in Brown, Black and Grey, and laminated in Golden Oak, Dark Walnut and Ultra Black.",
    },
    {
      q: "Are the profiles BIS certified?",
      a: "The BIS (ISI) licence for profiles under IS 17953:2023 is in process. The profiles carry a 15-year warranty.",
    },
  ],
  "wpc-door-frames": [
    {
      q: "What sizes of WPC door frame do you make?",
      a: "Three section sizes: 5×2.5, 4×2.5 and 3×2 inches.",
    },
    {
      q: "Are WPC door frames waterproof?",
      a: "Yes. Our WPC frames are 100% waterproof and termite-proof, so they do not swell in the monsoon the way timber can.",
    },
    {
      q: "Can WPC door frames be painted?",
      a: "Yes. They arrive ready to install and paint.",
    },
  ],
  "hdpe-pipes": [
    {
      q: "What sizes and pressure classes of HDPE pipe do you make?",
      a: "We make IS 4984 : 2016 HDPE pipe from 20 mm to 630 mm outside diameter, in PE63, PE80 and PE100, and in pressure classes PN 2.5 to PN 16.",
    },
    {
      q: "Which departments have approved SBM Gold HDPE pipes?",
      a: "WB PHED, PWD (West Bengal), WBSEDCL, Municipal Engineering Directorate (AMRUT) and MES.",
    },
    {
      q: "Can the pipes be used for Jal Jeevan Mission work?",
      a: "Yes. They are suitable for Jal Jeevan Mission and PHED water supply schemes.",
    },
    {
      q: "Do you supply HDPE pipe in coils?",
      a: "Yes. HDPE pipe is supplied in coils and in straight 6 m lengths.",
    },
  ],
  "upvc-agri-pipes": [
    {
      q: "Are SBM Gold uPVC pipes ISI marked?",
      a: "Yes. We hold the BIS licence for uPVC pipe to IS 4985, and the pipes carry the ISI mark. They are also approved by WB PHED and PWD (West Bengal).",
    },
    {
      q: "What sizes and classes are available?",
      a: "20 mm to 315 mm, in Class 1 to Class 5 (PN 2.5 to PN 10), supplied in straight 6 m lengths.",
    },
    {
      q: "Do you make casing pipe for borewells?",
      a: "Yes. We make casing pipe to IS 12818 for borewells.",
    },
  ],
  "water-tanks": [
    {
      q: "What water tank sizes do you make?",
      a: "From 100 litres to 10,000 litres.",
    },
    {
      q: "Are the tanks ISI marked and food grade?",
      a: "Yes. The tanks are ISI marked to IS 12701, food grade and UV protected.",
    },
    {
      q: "How many layers and which colours can I choose?",
      a: "Tanks come in 2, 3 and 4 layers, in green, blue, black and white.",
    },
  ],
  "wall-putty": [
    {
      q: "Can the putty be used on outside walls?",
      a: "Yes. It is made for both interior and exterior walls.",
    },
    {
      q: "What is SBM Gold wall putty made from?",
      a: "It is a white cement-based putty that gives paint a smooth, strong base.",
    },
    {
      q: "How do I check pack sizes and coverage?",
      a: "Call us toll free on 1800-8893-850 or send an enquiry with your wall area, and our Siliguri team will help you order the right quantity.",
    },
  ],
};
