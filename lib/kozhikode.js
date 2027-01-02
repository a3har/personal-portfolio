const time = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
})
const hour = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  hourCycle: "h23",
})

// What the clock says at home, wherever the visitor is.
export function getKozhikodeTime(now = new Date()) {
  const h = Number(hour.format(now))
  const part =
    h < 6 || h >= 23
      ? "night"
      : h < 12
      ? "morning"
      : h < 18
      ? "afternoon"
      : "evening"
  return { part, clock: time.format(now) }
}
