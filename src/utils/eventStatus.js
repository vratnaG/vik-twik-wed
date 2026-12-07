export function getEventStatus(event, currentTime) {
  if (currentTime >= new Date(event.endsAt).getTime()) {
    return "completed";
  }
  if (currentTime >= new Date(event.journeyStartsAt ?? event.startsAt).getTime()) {
    return "active";
  }
  return "upcoming";
}
