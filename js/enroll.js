const form = document.querySelector(".page-enroll .form");
const track = form.elements.track;
const course = form.elements.course;
const session = form.elements.session;
const sessionPlaceholder = session.options[0];
const sessionOptions = [...document.querySelector("#enroll-sessions").content.querySelectorAll("option")];
const status = document.querySelector("#enroll-status");
const params = new URLSearchParams(location.search);

function hasOption(select, value) {
  return Boolean(value) && [...select.options].some((option) => option.value === value);
}

function showField(select, visible) {
  select.disabled = !visible;
  select.closest(".form-group").hidden = !visible;
}

function updateSessions(preferredSession = session.value) {
  const eligible = course.disabled ? [] : sessionOptions.filter(
    (option) => option.dataset.course === course.value
  );
  session.replaceChildren(sessionPlaceholder, ...eligible.map((option) => option.cloneNode(true)));
  session.value = hasOption(session, preferredSession) ? preferredSession : "";
  showField(session, eligible.length > 0);
}

function updateTrack() {
  const visible = track.value === "stacjonarne";
  showField(course, visible);
  if (!visible) course.value = "";
  updateSessions();
}

const requestedTrack = params.get("track");
if (hasOption(track, requestedTrack)) track.value = requestedTrack;

const requestedCourse = params.get("course");
if (requestedTrack === "stacjonarne" && hasOption(course, requestedCourse)) {
  course.value = requestedCourse;
}
updateTrack();
if (requestedTrack === "stacjonarne" && requestedCourse === course.value && course.value) {
  updateSessions(params.get("session"));
}

track.addEventListener("change", updateTrack);
course.addEventListener("change", () => updateSessions());
form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "Formularz sprawdzony. Dane nie zostały wysłane. Aby zgłosić udział, skontaktuj się z Nicole.";
});
form.querySelector('button[type="submit"]').disabled = false;
