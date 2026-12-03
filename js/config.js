/* ── HackLancs site switches ──
 * The one file to edit to open or close sign-up. Loaded by every page.
 *
 * signupOpen  true opens sign-up: the "Register interest" buttons become "Sign up"
 *             and point at /signup/, which shows the Tito form.
 *             false keeps the "Applications open soon" state everywhere.
 * titoEvent   your event's path on Tito: the part after https://ti.to/,
 *             e.g. 'hacklancs/2027'. Sign-up only opens when this is set too.
 *
 * To check the Tito form before opening, visit /signup/?preview with titoEvent set.
 * The questions people are asked live in Tito: see docs/tito-setup.md. */
window.HACKLANCS = {
  signupOpen: false,
  titoEvent: 'hacklancs/2027',
};
