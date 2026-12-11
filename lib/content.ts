/* CONTENT LAYER. Version-controlled now; swap for MS calls later (SRS FR-CON-03). Legal text is a draft for counsel. */

export type Variant = {
  id: string;
  label: string;
  price: number;
  stock: "in" | "low" | "out";
  inventory: number | null;
};
export type ProductImage = {
  url: string;
  altText: string | null;
};
export type StoreProduct = {
  handle: string;
  title: string;
  tagline?: string;
  blurb: string;
  variants: Variant[];
  featuredImage: ProductImage | null;
  images: ProductImage[];
  sections?: [string, string][];
};

export const PRODUCT = {
  // handle: "sirius",
  // title: "Sirius",
  // tagline: "Body oil",
  // blurb:
  //   "A body oil of essential oils in a plant-based carrier, made by hand in small batches. Every bottle is numbered.",
  // variants: [
  //   { id: "sirius-100", label: "100ml", price: 16800, stock: "in" },
  //   { id: "sirius-250", label: "250ml", price: 34000, stock: "low" },
  // ] as Variant[],
  sections: [
    [
      "Benefits",
      "Long-lasting hydration without the heavy feel. This nourishing blend helps strengthen the skin's natural moisture barrier, improve softness and elasticity, and promote a smoother, more even-looking complexion. Rich in naturally occurring essential fatty acids helping maintain healthy-looking skin.\n The aromatic essential oil blend is designed to nourish the senses and provide a soothing experience.",
    ],
    [
      "How to use",
      "Cleanse with lukewarm water and pat dry, leaving skin damp. Within 3 minutes of leaving the shower, pour a few drops onto skin. Massage in light circles, up the limbs and outward from the navel. Cup your hands over your nose and breathe in the essential oils.",
    ],
    [
      "Ingredients",
      "Sesamum Indicum (Sesame) Seed Oil, Rosa Canina (Rosehip) Seed Oil, Olive Squalane, Daucus Carota Sativa (Carrot) Seed Oil, Argania Spinosa Kernel (Argan) Oil, Vitamin E (Tocopherol)",
    ],
    ["Essential Oil Blend", "Santalum Album (Sandalwood) Oil, Citrus Aurantium Amara (Neroli) Flower Oil, Citrus Sinensis Peel (Sweet Orange) Oil"],
    [
      "Care and caution",
      "Store away from light and heat and seal fully after each use. Patch test before first use. Avoid eyes and broken skin. Stop use if irritation occurs. Keep out of reach of children.",
    ],
  ] as [string, string][],
};
export const TRUST = [
  ["Hand-crafted", "Small, numbered batches, made by hand"],
  ["Natural", "Free from chemical actives"],
  ["Nourishing ", "Contains natural carrier oils that nourish the skin"],
  ["Mood Boosting", "A blend of essential oils designed to boost your mood"],
];
export const STEPS = [
  ["Damp skin", "Pat dry after your shower. Leave skin damp."],
  [
    "Within 3 minutes",
    "Pour the oil onto your skin and massage gently",
  ],
  ["Slow circles", "Light pressure, up the limbs and outward from the navel."],
  ["Three breaths", "Cup your hands over your nose. Pause a minute, and breathe in the Neroli"],
];
export const FAQ: [string, string][] = [
  [
    "Is Sirius natural?",
    "Yes. It is made with natural plant-derived ingredients.",
  ],
  [
    "Can I use it on my face?",
    "Sirius is made as a body oil. Patch test first and avoid eyes and broken skin.",
  ],
  [
    "Where do you deliver?",
    "Abuja (FCT) only for now. ",
  ],
  [
    "How long does delivery take?",
    "Usually 1 to 3 days depending on your area. The fee and estimate are shown before payment.",
  ],
  [
    "How do I pay?",
    "By card, bank transfer or USSD on our secure payment partner’s page. We never see or store your card details.",
  ],
  [
    "Can I cancel or return an order?",
    "Contact us before dispatch to cancel. See Returns and refunds for damaged or wrong items.",
  ],
  [
    "How do I track my order?",
    "You can track your order using the link in your confirmation email.",
  ],
  [
    "Do I need an account?",
    "No. Guest checkout is available. An account saves addresses and order history.",
  ],
];
export const BIZ = {
  legalName: "Kawny Essence",        // exactly as on your CAC certificate
  regNo: "[CAC registration number, e.g. RC 0000000 or BN 0000000]",
  address: "Abuja, FCT, Nigeria",
  email: "kawny.essence@gmail.com",
  privacyEmail: "kawny.essence@gmail.com",         // ideally create privacy@yourdomain and use it here
  phone: "+234 814 129 1606",
  hours: "Monday to Friday, 9am to 5pm (WAT)",
};
const B = BIZ;
const UPDATED = "7 December 2026";

export type Page = { title: string; intro?: string; updated?: string; blocks: [string, string][] };

export const PAGES: Record<string, Page> = {
  /* ------------------------------------------------------------------ ABOUT */
  about: {
    title: "About Kawny Essence",
    intro:
      "Kawny Essence makes body care for people who know how important it is to slow down. Our first product, Sirius, is a body oil built around one part of your day: the one right after your shower.",
    blocks: [
      [
        "Why we exist",
        `Most of us do not lose our rhythm in one dramatic moment. We lose it slowly, to noise, urgency and other people's schedules, until even looking after ourselves is squeezed into stolen minutes.\n\nKawny Essence began as a place to put our craft, and with a simple belief: your own pace was never gone. It was only drowned out. We are not here to teach you a new way to live. We want to give you one minute that runs on your time and not the clock's, and let that minute remind you of something you already know.`,
      ],
      [
        "Why one minute, and why after the shower",
        `The minute after a shower is a habit you already have, so it asks nothing new of you. It is also the best moment for body oil. Applied within about three minutes of leaving the shower, on skin that is still damp, the oil helps hold in the moisture your skin has just taken in.\n\nWe call the routine The Anchor, because it ties a pause to something you do every day: Shower.`,
      ],
      // [
      //   "A choice we made on purpose",
      //   "Many oil rituals ask you to warm the oil between your palms first. We took that step out. Warming lets the lighter aromatic compounds evaporate before they reach your skin, and we would rather keep the aroma than keep a pretty gesture. When we had to choose between a nicer ritual and a better product, we chose the product.",
      // ],
      [
        "What Sirius is, and is not",
        "Sirius is a body oil: essential oils in a plant-based carrier, with no actives. Its aroma is led by neroli. It is made with natural ingredients, blended by hand in small batches, and every bottle is numbered by hand before it leaves us.\n\nIt is not a medicine and we make no medical claims. We do say that its aroma may support a sense of calm.",
      ],
      // [
      //   "How we hold ourselves to the truth",
      //   "Before we put a claim on a bottle, a page or a post, we ask one question: is it true, and can it survive being questioned out loud? If it cannot, we cut it, even when it sounds good. You will not find invented urgency, countdown timers or exaggerated promises here. Prices are stated plainly, delivery fees are shown before you pay, and if something goes wrong with an order we would rather hear it from you directly.",
      // ],
      [
        "What the name means",
        "Kawny means cosmic in Arabic. Sirius, the brightest star in our night sky, is the name of our first oil. We like the tension in that: a sky-sized name on something earthly, plant-based and made by hand. It is a quiet nod, not a belief system we ask you to share.",
      ],
      [
        "Where we are going",
        "Sirius is the first product, not the whole brand. More body care is planned, and each product will be held to the same standard: made carefully, described honestly, and useful in a minute you already have. One day we would like Kawny to be something people belong to as well as buy from. For now, we are focused on doing one thing well.",
      ],
      [
        "Talk to us",
        `Questions about Sirius, your order or how we make it? Write to ${B.email}.`,
      ],
    ],
  },

  /* --------------------------------------------------------------- DELIVERY */
  delivery: {
    title: "Delivery information",
    intro:
      "We deliver within Abuja (FCT) only for now, and we arrange every delivery ourselves. This page tells you what to expect, from checkout to your door.",
    updated: UPDATED,
    blocks: [
      [
        "Delivery areas and fees",
        "Your delivery fee depends on how far your address is from our dispatch point. Choose your area at checkout and the fee is shown before you pay. There are no hidden charges.\n\nIf your area is not listed, or you are outside Abuja, please contact us before ordering. We cannot currently deliver outside the FCT.",
      ],
      [
        "How long it takes",
        "Delivery estimates start from the day we dispatch your order and are shown against each area above. Orders are processed Monday to Saturday. Sundays and public holidays are not working days.\n\nThese are estimates, not guarantees. Flooding, heavy traffic, road works and security closures can slow Abuja deliveries. If your order will be late, we will tell you.",
      ],
      [
        "From checkout to your door",
        `- You choose your area and pay on our secure checkout page. You get an order confirmation email straight away.
        - We prepare and hand-number your bottle, then dispatch it.
        - Our rider contacts you by phone or WhatsApp before arriving, so please keep your phone on.
        - You receive and check your order. You can follow progress at any time on the Track order page from the confirmation email.`,
      ],
      [
        "Tracking your order",
        "Use the Track order page sent to your email. Statuses are: Pending payment, Paid, Processing, Out for delivery and Delivered. Because we deliver ourselves there is no courier tracking number, but we will update the status as your order moves.",
      ],
      [
        "Getting your address right",
        "Please give a full street address, a landmark if helpful, and a phone number that will be answered. Abuja addresses can be hard to find, so a landmark or a pinned location saves everyone time. If you need to correct an address, contact us as soon as possible. We can change it up to the moment your order is dispatched.",
      ],
      [
        "If you are not available",
        "Our rider will try to reach you at least twice. You can name someone else to receive your order, such as a neighbour, security or reception, by telling us in the delivery notes at checkout. If we cannot complete delivery because the address or phone number was wrong or unreachable, we will contact you to arrange another attempt. If a second delivery needs an extra fee, we will tell you the amount before charging it. If we cannot reach you at all, we will refund the price of the products you paid for.",
      ],
      [
        "Checking your order when it arrives",
        "Please check that the bottle is sealed and undamaged and that the order is correct. It helps us to hear about any problem within 48 hours, with a photo, but this is a request and not a deadline. Your legal rights if something is damaged, defective or not as described are explained on our Returns and refunds page, and are not affected by this page.",
      ],
      [
        "Late or failed deliveries",
        "If your order has not arrived within 7 days of the estimated delivery date, you may cancel it and we will refund you in full. We will also refund you if we are unable to deliver your order for any reason on our side.",
      ],
      [
        "Delivery to someone else",
        "Sending Sirius as a gift? Enter the recipient's address and phone number at checkout. Please make sure the recipient can be reached on the number you give.",
      ],
      [
        "Questions about a delivery",
        `Write to ${B.email} or call ${B.phone} (${B.hours}) with your order number and we will help.`,
      ],
    ],
  },

  /* --------------------------------------------------------------- RETURNS */
  returns: {
    title: "Returns and refunds",
    intro:
      "We want you to be happy with Sirius. This policy explains your rights if something goes wrong and the extra goodwill returns we offer. It does not limit any right you have under Nigerian law, including the Federal Competition and Consumer Protection Act 2018.",
    updated: UPDATED,
    blocks: [
      [
        "Your legal rights come first",
        "Nothing in this policy, in our Terms and conditions, or on any receipt or notice removes or limits your statutory rights as a consumer. If a product is unsafe, defective, damaged, contaminated, not as described, or not what you ordered, you are entitled to return it and to a remedy. Under the Act, goods that fail to meet the required standards of safety or quality may be returned within three months of delivery without penalty, at our risk and expense.",
      ],
      [
        "What we will fix",
        "We will replace the product or refund you in full, as you prefer where the law gives you that choice, if your order:\n\n- arrives damaged,\n- is the wrong product or size,\n- is not as described on our website,\n- is defective, contaminated, smells off or is otherwise unfit for use\n\nWe pay for the return or collection of faulty or wrong items. You do not have to pay to send back something we got wrong.",
      ],
      [
        "How to make a claim",
        `Email ${B.email} with your order number, a short description of the problem and, where possible, photos of the product, the packaging and the seal. You may also call ${B.phone}. We will acknowledge your message within 2 working days and tell you what happens next. Please keep the product and its packaging until we have resolved your claim.\n\nWe do not need you to prove more than is reasonable. If something is wrong, we want to know.`,
      ],
      [
        "Skin reactions",
        "Please patch test before first use. If you have a reaction, stop using Sirius, wash the area with plain water and seek medical advice if it is serious or persists.",
      ],
      [
        "Changed your mind? Our goodwill return",
        "Nigerian law does not give a general right to return goods simply because you changed your mind, but we offer one anyway. You may return an unopened, unused bottle in its original sealed packaging within 7 days of delivery for a refund of the product price. Contact us first so we can arrange the return. Return delivery for a change of mind is at your cost, and the original delivery fee is not refunded.\n\nBecause Sirius is applied to the skin, we cannot accept opened or used bottles back for a change of mind, for hygiene and health reasons. This does not affect your rights if the product is faulty, unsafe or not as described.",
      ],
      [
        "Cancelling an order",
        "You may cancel an order for a full refund, including delivery, at any time before we dispatch it. Contact us as soon as you can with your order number. Once an order is out for delivery it cannot be cancelled, but the goodwill return above may still apply.\n\nIf we cancel your order because an item is unavailable, a price was clearly wrong, or we cannot deliver to you, we will refund you in full.",
      ],
      [
        "How and when you are refunded",
        "Refunds go back to the original payment method through our payment partner. We process approved refunds within 7 working days. After that, your bank or card provider may need a few more days to show it. If your refund has not arrived after that time, contact us and we will help you trace it.\n\nWhere the fault is ours, we refund the full amount you paid, including delivery.",
      ],
      // [
      //   "If we cannot agree",
      //   "We would like the chance to put things right first. If you are not satisfied with our response, you may complain to the Federal Competition and Consumer Protection Commission (FCCPC) at fccpc.gov.ng, or take your claim to the Competition and Consumer Protection Tribunal or a court. Using our complaints process does not stop you doing so.",
      // ],
      [
        "Contact",
        `${B.legalName}, ${B.address}. Email: ${B.email}, phone ${B.phone}, ${B.hours}.`,
      ],
    ],
  },

  /* -------------------------------------------------------------- PRIVACY */
  privacy: {
    title: "Privacy policy",
    intro:
      "This policy explains how we collect, use, store and protect your personal data when you use kawnyessence.store and buy from us. We handle your data in line with the Nigeria Data Protection Act 2023 (NDPA) and the Nigeria Data Protection Commission's General Application and Implementation Directive 2025 (GAID).",
    updated: UPDATED,
    blocks: [
      [
        "Who is responsible for your data",
        `The data controller is ${B.legalName}, trading as Kawny Essence,\ of ${B.address}. For any privacy question or request, contact us at ${B.privacyEmail} or ${B.phone}.`,
      ],
      [
        "What we collect",
        "- Order details: your name, delivery address, phone number, email address, the products you order and any delivery notes you give us.\n- Account details: your email address and name if you create an account. We do not store a password for you; sign-in is handled by Shopify using a one-time code sent to your email.\n- Payment confirmation: whether a payment succeeded and its reference. We never see or store your full card number or bank login details; these are entered only on our payment partners' secure pages.\n- Messages: what you send us through the contact form or by email.\n- Technical data: basic device and browser information, and pages visited, but only if you accept analytics cookies.\n- Marketing choices: your email address and consent if you subscribe to our newsletter.",
      ],
      [
        "Why we use it, and our legal basis",
        "We process personal data only where the NDPA allows it:\n\n- To take, pay for, deliver and support your order, and to keep records of it. Legal basis: performance of our contract with you.\n- To meet legal duties such as tax, accounting and responding to lawful requests. Legal basis: legal obligation.\n- To prevent fraud, keep our website secure and improve how it works. Legal basis: our legitimate interests, which we balance against your rights.\n- To send you our newsletter and offers. Legal basis: your consent, which you can withdraw at any time.\n- To measure how the site is used through analytics. Legal basis: your consent.\n\nWe do not make decisions about you using automated processing that has legal or similarly significant effects, and we do not sell your personal data.",
      ],
      [
        "Who we share it with",
        "We share personal data only with service providers that help us run the store, and only as needed:\n\n- Shopify, which hosts our store, checkout, orders and customer accounts.\n- Paystack, which processes payments.\n- Our email and website hosting providers.\n- Google Analytics, only if you accept analytics cookies.\n- Professional advisers, regulators or authorities where the law requires it.\n\nThese providers act on our instructions or under their own legal obligations and must protect your data. Your delivery name, address and phone number are used by us to make deliveries.",
      ],
      [
        "Transfers outside Nigeria",
        "Some of our providers, such as Shopify and Google, store or process data on servers outside Nigeria. Where we transfer personal data abroad, we do so only in line with the NDPA and the NDPC's cross-border transfer rules, for example to providers that offer an adequate level of protection or are bound by appropriate safeguards.",
      ],
      [
        "Cookies and similar technologies",
        "Essential cookies and local storage keep your cart, your cookie choice, your sign-in session and your light or dark display setting working. These are needed for the site to function. We set analytics cookies only if you click Accept on our cookie banner, and we configure analytics so that it does not receive your name, email, phone number or address. You can change your choice at any time through Cookie settings in the footer, and you can clear cookies in your browser.",
      ],
      [
        "How long we keep it",
        "We keep order and payment records for as long as tax, accounting and consumer law require, which is generally up to 6 years. Account details are kept until you ask us to delete your account, subject to records we must keep. Contact form messages are kept for up to 24 months. Newsletter details are kept until you unsubscribe. We delete or anonymise data we no longer need.",
      ],
      [
        "How we protect it",
        "We use encrypted connections (HTTPS), keep secret keys and access tokens on our servers and away from your browser, limit who can access personal data, and use trusted payment and commerce platforms. No system is perfectly secure, so if a personal data breach occurs we will respond promptly. Where the law requires, we notify the Nigeria Data Protection Commission within 72 hours of becoming aware of the breach, and we notify affected people without undue delay when the risk to them is high.",
      ],
      [
        "Your rights",
        "Under the NDPA you have the right to:\n\n- be informed about how your data is used\n- access the personal data we hold about you\n- have inaccurate data corrected\n- ask us to delete your data, where we have no lawful reason to keep it\n- restrict or object to certain processing, including direct marketing\n- receive your data in a portable format where it applies\n- withdraw consent at any time, without affecting earlier lawful processing\n- not be subject to a decision based only on automated processing that significantly affects you\n\nTo use any of these rights, email " + B.privacyEmail + ". We may need to confirm your identity first, and we will respond within one month. There is no charge unless a request is clearly unfounded or excessive.",
      ],
      [
        "Children",
        "Our website is not directed at anyone under 18 and we do not knowingly collect data from children. If you believe a child has given us personal data, contact us and we will delete it.",
      ],
      [
        "Marketing emails",
        "We send newsletters only to people who have asked for them. Every email has an unsubscribe link, or you can write to us and we will stop. Order and service emails, such as receipts and delivery updates, are not marketing and will still be sent.",
      ],
      [
        "Complaints",
        "Please tell us first so we can put things right. You also have the right to complain to the Nigeria Data Protection Commission (NDPC) at ndpc.gov.ng.",
      ],
      [
        "Changes to this policy",
        `We may update this policy when our practices or the law change. The date at the top shows the latest version. If we make an important change, we will tell you by email or a notice on the site. This version was last updated on ${UPDATED}.`,
      ],
    ],
  },

  /* ---------------------------------------------------------------- TERMS */
  terms: {
    title: "Terms and conditions",
    intro:
      "These terms apply when you browse kawnyessence.com or buy from us. Please read them together with our Delivery information, Returns and refunds and Privacy policy.",
    updated: UPDATED,
    blocks: [
      [
        "1. Who we are",
        `This website is operated by ${B.legalName}, trading as Kawny Essence of ${B.address}. You can reach us at ${B.email} or ${B.phone} (${B.hours}). In these terms, "we", "us" and "our" mean Kawny Essence, and "you" means the person using the website or placing an order.`,
      ],
      [
        "2. Your rights as a consumer",
        "These terms are meant to be fair and clear. Nothing in them excludes or limits any right you have under Nigerian law, including the Federal Competition and Consumer Protection Act 2018 (FCCPA), and no term of ours is intended to waive your right to return defective, unsafe or misdescribed goods. If any term conflicts with a right you have by law, the law prevails.",
      ],
      [
        "3. Using the site and ordering",
        "To buy from us you must be at least 18 years old, or have a parent or guardian's permission, and give accurate details. We currently deliver within Abuja (FCT) only. By placing an order you confirm that you have read and accept these terms.",
      ],
      [
        "4. Products and information",
        "We describe our products as accurately as we can. Sirius is a cosmetic body oil made with natural ingredients. It is not a medicine and is not intended to diagnose, treat or prevent any condition. Colours on screen and bottle numbering may vary slightly. Please read the ingredients and use instructions on the product page and packaging before use.",
      ],
      [
        "5. Prices and taxes",
        "Prices are in Nigerian Naira and include value added tax where it applies. The delivery fee for your area is shown separately and before you pay. If we discover that a price shown was clearly wrong, we will tell you before dispatch and you may either confirm your order at the correct price or cancel it for a full refund.",
      ],
      [
        "6. How a contract is formed",
        "Placing an order is an offer to buy. Our order confirmation email confirms that we have received it, and a contract is formed when we confirm that your payment has been received and the order is accepted. We may decline or cancel an order if an item is out of stock, we cannot deliver to your address, a price was clearly wrong, or we reasonably suspect fraud. If we do, we will tell you and refund anything you have paid in full.",
      ],
      [
        "7. Payment",
        "You pay on our secure checkout page, using the methods shown there, which are processed by our payment partners including Shopify and Paystack. We do not see or store your full card details. Your payment is subject to your bank's and our payment partners' own terms. If a payment is declined or not confirmed, we will not process the order.",
      ],
      [
        "8. Delivery",
        "We deliver within Abuja as described on our Delivery information page. Delivery estimates are not guarantees, but we will deliver within a reasonable time and tell you if there is a delay. The goods are at our risk until they are delivered to you, and ownership passes to you when we have received full payment and delivery is made. If an order is not delivered within 7 days of the estimated date, you may cancel it for a full refund.",
      ],
      [
        "9. Cancellations, returns and refunds",
        "Our Returns and refunds page explains how to cancel an order, return faulty or misdescribed goods and obtain a refund, and sets out the goodwill return we offer for unopened bottles. It forms part of these terms and does not reduce your statutory rights.",
      ],
      [
        "10. Safe use of our products",
        "Patch test before first use, follow the directions on the packaging, keep the product away from eyes and broken skin, and keep it out of reach of children. Stop using it and seek medical advice if you have a reaction. If you are pregnant, breastfeeding, have a skin condition or are allergic to botanical ingredients, check the ingredients and speak to a healthcare professional before use.",
      ],
      [
        "11. Accounts",
        "You can buy as a guest or create an account. Sign-in is handled by Shopify using a one-time code sent to your email, so please keep your email account secure. You are responsible for activity under your account. We may suspend an account that is used unlawfully or abusively, after telling you why where it is reasonable to do so.",
      ],
      [
        "12. Acceptable use of the website",
        "You must not use the website unlawfully, attempt to gain unauthorised access to it or its systems, introduce malware, overload it, scrape it in an automated way without our written permission, or interfere with other people's use of it. Unauthorised access or interference may be a criminal offence under Nigerian law, including the Cybercrimes (Prohibition, Prevention, etc.) Act, and we may report it.",
      ],
      [
        "13. Intellectual property",
        "The Kawny Essence name, logo, star mark, product names including Sirius, text, photography, video and design are owned by us or used with permission. You may view and share the site for personal, non-commercial purposes. You may not copy, adapt or use our content or brand for commercial purposes without our written permission.",
      ],
      [
        "14. Reviews and content you send us",
        "If you submit a review or other content, it must be truthful, based on your own experience and lawful. You keep ownership but give us a non-exclusive licence to display it on our website and social channels. We may remove content that is unlawful, misleading or abusive. We will not publish fake reviews or pay for positive ones without saying so.",
      ],
      [
        "15. Our responsibility to you",
        "We are responsible for loss or damage that is a foreseeable result of our breach of these terms or our negligence. We do not exclude or limit liability for death or personal injury caused by our negligence, for fraud or fraudulent misrepresentation, for supplying unsafe or defective goods, or for anything that cannot be excluded under Nigerian law. Subject to that, we are not liable for loss that was not foreseeable, or for loss caused by a failure to follow the use instructions.",
      ],
      [
        "16. Events beyond our control",
        "We are not in breach of these terms where delay or failure is caused by events outside our reasonable control, such as severe flooding, public disruption, power or network failure, fuel shortages or the actions of authorities. We will tell you if an event affects your order and, if it delays delivery for more than 7 days beyond the estimate, you may cancel for a full refund.",
      ],
      [
        "17. Privacy",
        "We handle personal data as described in our Privacy policy, in line with the Nigeria Data Protection Act 2023.",
      ],
      [
        "18. Links to other sites",
        "Our website may link to other sites, such as Instagram or our payment and checkout partners. We do not control those sites and are not responsible for their content or practices.",
      ],
      [
        "19. Changes to these terms",
        `We may update these terms. The version in force when you place an order applies to that order. The date at the top shows when they were last updated (${UPDATED}).`,
      ],
      [
        "20. Complaints and disputes",
        `Please contact us first at ${B.email}. We will acknowledge your complaint within 2 working days and aim to respond fully within 14 days. If we cannot resolve it, we are willing to try mediation in good faith. You may at any time complain to the Federal Competition and Consumer Protection Commission (FCCPC), or take your claim to the Competition and Consumer Protection Tribunal or a court of competent jurisdiction.`,
      ],
      [
        "21. Governing law and courts",
        "These terms and any contract between us are governed by the laws of the Federal Republic of Nigeria. Subject to your right to approach the FCCPC or the Tribunal, the courts of the Federal Capital Territory, Abuja have jurisdiction over any dispute.",
      ],
      [
        "22. General",
        "These terms, with the pages they refer to, are our whole agreement with you about your purchase. If a court finds any part invalid, the rest remains in force. If we do not enforce a right straight away, we have not given it up. You may not transfer your rights under a contract with us without our written consent. These terms are written in English.",
      ],
    ],
  },
};

/** Show the homepage reviews section only when there are at least 3 (MIN_REVIEWS). Add real reviews here or load them from your review app. */
export type Review={name:string;rating:number;text:string}
export const REVIEWS:Review[]=[]
export const MIN_REVIEWS=3
