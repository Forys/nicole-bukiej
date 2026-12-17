const { courses, sessions } = require("./stacjonarne.json");

const warsawDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Warsaw" });
const polishDate = new Intl.DateTimeFormat("pl-PL", { dateStyle: "long", timeZone: "UTC" });
const isoDate = /^\d{4}-\d{2}-\d{2}$/;

function readDate(value) {
  if (typeof value !== "string" || !isoDate.test(value)) return null;

  const date = new Date(value + "T00:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? date : null;
}

// A session has id, courseSlug, startDate and status, with optional endDate,
// price, availability and registrationOpen. Dates use YYYY-MM-DD.
module.exports = function () {
  const today = warsawDate.format(new Date());
  const coursesBySlug = new Map(courses.map((course) => [course.slug, course]));
  const upcoming = [];

  for (const session of sessions) {
    if (session.status !== "published" || !session.id || session.startDate < today) continue;

    const course = coursesBySlug.get(session.courseSlug);
    const start = readDate(session.startDate);
    const end = session.endDate ? readDate(session.endDate) : start;
    if (!course || !start || !end || end < start) continue;

    upcoming.push({
      ...session,
      course,
      registrationOpen: session.registrationOpen !== false,
      dateLabel: polishDate.formatRange(start, end)
    });
  }

  const all = upcoming.sort((first, second) => first.startDate.localeCompare(second.startDate));
  const byCourse = Object.fromEntries(courses.map((course) => [course.slug, []]));

  for (const session of all) byCourse[session.courseSlug].push(session);

  return { all, byCourse };
};
