export const MOR_RESULTS = [
  { domain: "fitpulse.ai",    price: 2499, makeOffer: false },
  { domain: "burnzone.com",   price: 1299, makeOffer: false },
  { domain: "activeloop.io",  price: 3999, makeOffer: false },
  { domain: "corefuelco.com", price:  899, makeOffer: false },
  { domain: "motionhq.com",   price: null, makeOffer: true  },
];

export const NON_MOR_RESULTS = [
  { domain: "estatevault.com",  price: 4799 },
  { domain: "premiernests.ai",  price: 3299 },
  { domain: "luxlivingco.com",  price: 5499 },
];

export const TRANSFER_MILESTONES = [
  { label: "Order Placed",         sublabel: "Payment recorded\nFee snapshot frozen",   time: "0 h" },
  { label: "Transfer Initiated",   sublabel: "Auth code sent\nor registry push",         time: "< 24 h" },
  { label: "Domain Delivered",     sublabel: "Active in buyer's\naccount",               time: "24–48 h" },
];

// Colours
export const TEAL   = "#0d9488";
export const VIOLET = "#7c3aed";
export const DARK   = "#0f172a";
export const SLATE  = "#f8fafc";
