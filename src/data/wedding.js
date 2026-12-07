export const contactEmail = "vratnag@gmail.com,vijay93mm@gmail.com,charianand.maurya@gmail.com";
export const contactNumber = "+91 9795979897, +91 7905651900, +91 8967609080";

export const pageOptions = [
  { id: "wedding", label: "Wedding" },
  { id: "reception", label: "Reception" },
  { id: "bride", label: "Bride" },
  { id: "groom", label: "Groom" },
];

export const defaultPageIds = ["wedding", "bride", "groom"];
const eventPageIds = ["wedding", "reception"];
const couplePageIds = ["bride", "groom"];

export function getPageIdsFromQuery(value) {
  if (value === null) {
    return null;
  }

  const requestedIds = new Set(
    value.split(",").map((id) => id.trim().toLowerCase()),
  );
  const selectedEventIds = eventPageIds.filter((id) => requestedIds.has(id));

  return selectedEventIds.length > 0
    ? [...selectedEventIds, ...couplePageIds]
    : defaultPageIds;
}

const eventDetails = {
  wedding: {
    id: "wedding",
    eyebrow: "The wedding",
    title: "The beginning of forever",
    description:
      "Vikas and Twinkle invite you to join them as they begin their life together.",
    image: "/resources/images/wedding-invitation.png",
    video: "/resources/videos/wedding-film.mp4",
    dateVenue:
      "12 December 2026 (Saturday)\n6:00 PM onwards\nThe Premnagar's Devam Lawn and Banquet\nMahmoodnagar, Mahilabad, Lucknow, Uttar Pradesh 226102",
    startsAt: "2026-12-12T18:00:00+05:30",
    journeyStartsAt: "2026-12-12T08:30:00+05:30",
    endsAt: "2026-12-12T22:00:00+05:30",
    location:
      "The Premnagar's Devam Lawn and Banquet, Mahmoodnagar, Mahilabad, Lucknow, Uttar Pradesh 226102",
    googleMapsUrl: "https://maps.app.goo.gl/mZXBMhGfvTcZWBos6",
    note:
      "The baraat will leave from my home at 8:30 AM. You may also reach directly to the venue.",
    schedule: [
      { time: "8:30 AM", title: "Baraat departs from home" },
      { time: "6:00 PM", title: "Wedding celebration begins" },
    ],
    baraatTrackingUrl: "",
    homeCelebration: {
      title: "Haldi & Mehndi",
      venue: "Happening at home",
      address:
        "Shri Ram Chandra Mission Ashram Campus, near Sushant City Phase-1, Jungle Dhusar (Bhatta Chauraha), Pipraich Road, Gorakhpur 273014",
      googleMapsUrl: "https://maps.app.goo.gl/xikjBKavf9DJwVE47",
    },
  },
  reception: {
    id: "reception",
    eyebrow: "The reception",
    title: "An evening to celebrate",
    description:
      "Please join Vikas and Twinkle, their family, and friends for an evening of celebration.",
    image: "/resources/images/wedding-reception.png",
    video: "/resources/videos/reception-film.mp4",
    dateVenue:
      "14 December 2026 (Monday)\n5:00 PM onwards\nRoyal Palace\nShivam Complex, Medical Road, near Arogya Mandir, Anandvibhar, Gorakhpur, Uttar Pradesh 273003",
    startsAt: "2026-12-14T17:00:00+05:30",
    endsAt: "2026-12-14T20:30:00+05:30",
    location:
      "Royal Palace, Shivam Complex, Medical Road, near Arogya Mandir, Anandvibhar, Gorakhpur, Uttar Pradesh 273003",
    googleMapsUrl: "https://maps.app.goo.gl/LsdCN8h7DkUGXzbR6",
    note: "Please reach directly to the venue.",
    schedule: [
      { time: "5:00 PM", title: "Reception begins" },
    ],
  },
};

export const events = eventDetails;

export const combinedEventsVideo = {
  eyebrow: "The wedding and reception",
  image: "/resources/images/wedding-hero.png",
  video: "/resources/videos/combined-wedding-reception-film.mp4",
};

export const couple = [
  {
    id: "groom",
    role: "The groom",
    name: "Vikas",
    portrait: "/resources/images/groom-portrait.png",
    familyPhoto: "/resources/images/groom-family.png",
    familyDetails: {
      "Father": "Mr. Vijay Shanker Maurya",
      "Mother": "Mrs. Suman Maurya",
      "Elder Brother": "Mr. Anand Ratna",
      "Sister-in-law": "Mrs. Pooja Chandra"
    }
  },
  {
    id: "bride",
    role: "The bride",
    name: "Twinkle",
    portrait: "/resources/images/bride-portrait.png",
    familyPhoto: "/resources/images/bride-family.png",
    familyDetails: {
      "Father": "Mr. Shiv Shankar Maurya",
      "Mother": "Mrs. Sushma Maurya",
      "Elder Sister": "Mrs. Anika Maurya",
      "Brother-in-law": "Mr. Arvind Maurya",
      "Elder Brother": "Mr. Mayank Maurya",
      "Sister-in-law": "Mrs. Sonali Galav"
    }
  }
];
