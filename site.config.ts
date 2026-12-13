import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Andrea's Kitchen Jamaican Cuisine",
  shortName: "Andrea's Kitchen",
  tagline: "Jamaican catering in Mississauga for weddings, events and special orders. Taste the love.",
  category: "Jamaican catering",
  schemaType: "FoodEstablishment",
  area: "Mississauga, ON",
  siteUrl: "https://andreas-kitchen-ca.vercel.app",

  theme: {
    preset: "warm-food",
    colors: { accent: "#1f8a66" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Jamaican catering in Mississauga",
    headline: "Taste the love",
    subhead: "Andrea's Kitchen Jamaican Cuisine is accepting catering orders for weddings and events, large, small or somewhere in between. Our speciality is authentic Jamaican cuisine, and we also accept special orders. Food Handler Certified. Call 416-557-1204 or DM us for quotes.",
    primaryCta: { label: "Call 416-557-1204", href: "tel:+14165571204" },
    images: [
      { src: "/images/post-5.jpg", alt: "A tray of spiced bites garnished with herbs by Andrea's Kitchen Jamaican Cuisine", width: 1440, height: 1080 },
      { src: "/images/post-13.jpg", alt: "Jerk chicken by Andrea's Kitchen Jamaican Cuisine", width: 480, height: 854 },
      { src: "/images/post-2.jpg", alt: "Escovitch snapper with peppers and onions by Andrea's Kitchen Jamaican Cuisine", width: 480, height: 853 },
    ],
    secondaryCta: { label: "See the food", href: "#gallery" },
  },

  highlights: [
    "Accepting catering orders",
    "Authentic Jamaican cuisine",
    "Weddings and events",
    "Special orders",
    "Food Handler Certified",
  ],

  about: {
    title: "Welcome to Andrea's Kitchen",
    body: [
      "Andrea's Kitchen Jamaican Cuisine offers a wide range of catering services from Mississauga. While our speciality is authentic Jamaican cuisine, we provide delicious options from various cuisines and also accept special orders.",
      "Each fish is handpicked for freshness, our Gungo rice and peas is made with fresh coconut, and every dish is delivered to your table with love. Whether your event is large, small or somewhere in between, we've got you covered.",
    ],
    image: { src: "/images/post-9.jpg", alt: "A small wedding spread of fried chicken by Andrea's Kitchen Jamaican Cuisine", width: 480, height: 854 },
  },

  menu: {
    label: "Menu",
    title: "Jamaican favourites",
    variant: "list",
    showPrices: false,
    priceNote: "Contact us by phone or DM for quotes.",
    groups: [
      {
        title: "Favourites",
        items: [
          { name: "Jerk chicken", description: "Our jerk chicken, a crowd favourite." },
          { name: "Escovitch snapper", description: "Fresh fish, each one handpicked for freshness." },
          { name: "Stew peas and rice", description: "With pork or without pork." },
          { name: "Gungo rice and peas", description: "Made with fresh coconut." },
          { name: "Pepper shrimp", description: "Spicy pepper shrimp." },
          { name: "Roasted breadfruit", description: "Roasted over the coals." },
        ],
      },
      {
        title: "Catering",
        items: [
          { name: "Wedding catering", description: "Food and serving for your wedding guests." },
          { name: "Event catering", description: "Large, small or somewhere in between." },
          { name: "Special orders", description: "Options from various cuisines and special orders." },
        ],
      },
    ],
    footnote: "Pickup in Mississauga or delivery (fees apply).",
  },

  gallery: {
    title: "From our kitchen",
    items: [
      { src: "/images/post-5.jpg", width: 1440, height: 1080, alt: "A tray of spiced bites garnished with herbs by Andrea's Kitchen Jamaican Cuisine", caption: "Pumpkin and spice", href: "https://www.instagram.com/p/DPzpZjujFLh/" },
      { src: "/images/post-13.jpg", width: 480, height: 854, alt: "Jerk chicken by Andrea's Kitchen Jamaican Cuisine", caption: "Jerk chicken", href: "https://www.instagram.com/p/DICBYJfMjFk/" },
      { src: "/images/post-2.jpg", width: 480, height: 853, alt: "Escovitch snapper with peppers and onions by Andrea's Kitchen Jamaican Cuisine", caption: "Escovitch snapper", href: "https://www.instagram.com/p/DXhVK2pjsWy/" },
      { src: "/images/post-4.jpg", width: 480, height: 853, alt: "Stew peas and rice with salad by Andrea's Kitchen Jamaican Cuisine", caption: "Stew peas and rice", href: "https://www.instagram.com/p/DWUQp6ykocV/" },
      { src: "/images/post-8.jpg", width: 480, height: 854, alt: "Pepper shrimp by Andrea's Kitchen Jamaican Cuisine", caption: "Pepper shrimp", href: "https://www.instagram.com/p/DNlCsIaR1Rq/" },
      { src: "/images/post-9.jpg", width: 480, height: 854, alt: "A small wedding spread of fried chicken by Andrea's Kitchen Jamaican Cuisine", caption: "Small wedding spread", href: "https://www.instagram.com/p/DNOUWpTxfGD/" },
      { src: "/images/post-11.jpg", width: 480, height: 853, alt: "Breadfruit roasting on hot coals by Andrea's Kitchen Jamaican Cuisine", caption: "Roasted breadfruit", href: "https://www.instagram.com/p/DM-TkjZpZDM/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "andreas_kitchen",
    embeds: ["https://www.instagram.com/p/DXhVK2pjsWy/", "https://www.instagram.com/p/DNOUWpTxfGD/", "https://www.instagram.com/p/DICBYJfMjFk/"],
  },

  order: {
    label: "Order",
    title: "Catering orders and quotes",
    intro: "Call 416-557-1204 or DM us for quotes and info. Pickup in Mississauga or delivery (fees apply).",
    headerCtaLabel: "DM us",
    dmMessage: "Hi Andrea's Kitchen! I would like a catering quote.\nEvent:\nDate:\nGuest count:\nPickup or delivery:",
    links: [
      { label: "Call 416-557-1204", href: "tel:+14165571204" },
      { label: "Message on Instagram", href: "https://ig.me/m/andreas_kitchen" },
    ],
    note: "Mississauga, serving the GTA. Food Handler Certified.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I get a quote?", a: "Contact us by phone at 416-557-1204 or by DM for quotes and info." },
    { q: "Do you deliver?", a: "Pickup is in Mississauga, and delivery is available (fees apply)." },
    { q: "Do you cater weddings?", a: "Yes. We cater weddings and events, large, small or somewhere in between." },
    { q: "Do you only cook Jamaican food?", a: "Our speciality is authentic Jamaican cuisine, and we also provide options from various cuisines and accept special orders." },
  ],

  contact: {
    title: "Contact",
    area: "Mississauga, ON",
    phone: "416-557-1204",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/andreas_kitchen/" },
      { label: "TikTok", href: "https://www.tiktok.com/@andreaskitchengta" },
    ],
  },

  seo: {
    title: "Andrea's Kitchen Jamaican Cuisine | Jamaican catering in Mississauga",
    description: "Jamaican catering in Mississauga for weddings, events and special orders. Jerk chicken, escovitch snapper, stew peas and more. Call 416-557-1204.",
    keywords: ["Andrea's Kitchen", "Jamaican catering Mississauga", "Jamaican food GTA", "wedding catering Mississauga"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
