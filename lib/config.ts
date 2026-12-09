/* Client-safe settings only. Secrets live in lib/shopify.ts (server) and env vars. */
export const CONFIG = {
  brand: "Kawny Essence",
  currency: "NGN",
  contact: {
    email: "kawny.essence@gmail.com",
    phone: "+234 814 129 0616",
    hours: "Mon to Fri, 9am to 5pm WAT",
    instagram: "https://www.instagram.com/kawny_essence/?hl=en",
  },
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  // zones: [
  //   {
  //     id: "z1",
  //     name: "Galadimawa and neighbours",
  //     areas:
  //       "Galadimawa, Sun City, Games Village, Kaura, Lokogoma, Kabusa, Dakwo, Duboyi",
  //     fee: 2000,
  //     eta: "Same day or next day",
  //   },
  //   {
  //     id: "z2",
  //     name: "Inner ring",
  //     areas:
  //       "Apo, Gaduwa, Dutse, Wumba, Kafe, Lugbe, Life Camp, Jabi, Gwarinpa",
  //     fee: 3000,
  //     eta: "1 day",
  //   },
  //   {
  //     id: "z3",
  //     name: "Central Abuja",
  //     areas:
  //       "Garki, Wuse, Utako, Maitama, Asokoro, Central Area, Katampe, Kado, Guzape",
  //     fee: 4500,
  //     eta: "1 to 2 days",
  //   },
  //   {
  //     id: "z4",
  //     name: "Outskirts",
  //     areas: "Kubwa, Nyanya, Mpape, Bwari, Kuje, Gwagwalada",
  //     fee: 6500,
  //     eta: "2 to 3 days",
  //   },
  // ],
};
/** Shopify's shipping rate for Nigeria must equal BASE_FEE. Farther zones add (fee - BASE_FEE) as a delivery surcharge line. */
// export const BASE_FEE = 2000;
export const naira = (n: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(n);
