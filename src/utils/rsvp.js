function getEventName(event) {
  const name = event.eyebrow.replace(/^the\s+/i, "");
  return name.charAt(0).toUpperCase() + name.slice(1);
}

export function createRsvpMailto(email, selectedEvents) {
  const recipients = email
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean)
    .join(",");
  const eventNames = selectedEvents.map(getEventName);
  const subject = `Excited to celebrate with you! Vikas & Twinkle's ${eventNames.join(" & ")}`;
  const details = selectedEvents
    .map((event) => `${getEventName(event)}:\n${event.dateVenue ?? ""}`)
    .join("\n\n");
  const invitation = eventNames.map((name) => name.toLowerCase()).join(" and ");
  const body = [
    "Dear Vikas and Twinkle,",
    "",
    `Thank you so much for the lovely invitation to your ${invitation}! I am delighted to confirm that I will be attending:`,
    "",
    details,
    "",
    "I am really looking forward to celebrating this wonderful milestone with you both. Wishing you a lifetime filled with love, happiness, and success as you embark on this new chapter together.",
    "",
    "See you soon!",
    "",
    "Warm regards,",
    "",
    "[Your Name]",
  ].join("\n");

  return `mailto:${recipients}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
