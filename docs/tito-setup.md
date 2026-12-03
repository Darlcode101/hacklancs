# Setting up sign-up on Tito

The sign-up form is hosted by Tito and shown on [hacklancs.com/signup](https://hacklancs.com/signup/). The website only embeds it. Tickets and questions are set up in the Tito dashboard, and the switch that opens sign-up is in `js/config.js`.

## 1. Create the event

In the Tito dashboard, create an event:

- **Name:** HackLancs 2027
- **Date:** Saturday 6 March 2027
- **Location:** Lancaster University (add the building once confirmed)
- **Currency:** GBP

The event's address is `https://ti.to/<account>/<event>`. You'll need the `<account>/<event>` part for step 4.

## 2. Create the ticket

- **Name:** Hacker
- **Price:** free
- **Quantity:** 200
- **Description:** "A free place at HackLancs 2027. Food and drink included."
- Tick **one ticket per person** if Tito offers it, so nobody books a place for someone else.

If you want a waitlist once places run out, turn it on in the event settings.

## 3. Add the questions

Tito already asks for name and email. Add these under **Questions**, attach every one to the Hacker ticket, and mark them required where the table says so.

### About you

| Question | Type | Required | Options |
| --- | --- | --- | --- |
| Which university do you go to? | Text | Yes | |
| What are you studying, and which year are you in? | Text | Yes | |
| Level of study | Dropdown | Yes | Undergraduate · Postgraduate taught · PhD · Other |
| Is this your first hackathon? | Radio | No | Yes · No |
| How did you hear about HackLancs? | Dropdown | No | Friend or coursemate · LU CompSoc · Instagram · Discord · Lecturer or department · Hackathons UK · Other |

### On the day

| Question | Type | Required | Options |
| --- | --- | --- | --- |
| T-shirt size (unisex fit) | Dropdown | Yes | XS · S · M · L · XL · XXL · 3XL · No T-shirt, thanks |
| Dietary requirements | Checkboxes | No | Vegetarian · Vegan · Halal · Kosher · Gluten-free · Dairy-free · Nut allergy · Other |
| Any allergies or other dietary needs we should know about? | Long text | No | |
| Do you have any accessibility requirements? | Long text | No | |
| Emergency contact name | Text | Yes | |
| Emergency contact phone number | Text | Yes | |
| Upload your CV (optional) | File | No | Tito's limit is 5MB |

### Agreements

These are the legal and consent questions. The first three must be ticked to finish signing up. The last two are genuine choices, so they must **not** be required or pre-ticked.

| Question | Type | Required |
| --- | --- | --- |
| I confirm I will be 18 or over on Saturday 6 March 2027. | Single checkbox | Yes |
| I have read and agree to the HackLancs code of conduct (hacklancs.com/code-of-conduct). | Single checkbox | Yes |
| I have read the HackLancs privacy notice (hacklancs.com/privacy) and agree to my details being used to run the event. | Single checkbox | Yes |
| There will be a photographer on the day. Are you happy to appear in photos and videos HackLancs shares? | Radio: "Yes, that's fine" · "No, please leave me out" | Yes, but either answer is fine |
| Share my name, email, university, course and CV (if I uploaded one) with HackLancs sponsors so they can contact me about jobs and internships. | Single checkbox | No |

Then use **Reorder** on the Questions page so they appear in the order above, with the CV straight before the agreements. Tito doesn't keep the order you added them in.

If you change what's collected, update the privacy notice at `privacy/index.html` to match.

## 4. Check the form, then switch sign-up on

1. In `js/config.js`, set `titoEvent` to your `<account>/<event>`, for example `'hacklancs/2027'`. Leave `signupOpen: false`.
2. Push, then open [hacklancs.com/signup/?preview](https://hacklancs.com/signup/?preview). The form shows there for you to test while the rest of the site still says "Applications open soon". The box stays empty while the Tito event is still a draft: activate the event first. Put the ticket on sale too if you want to do a test sign-up. GitHub Pages caches `config.js` for up to 10 minutes, so a hard refresh may be needed after a change.
3. Do a test sign-up, check the answers appear in Tito, then delete the test registration.
4. When you're ready to open, set `signupOpen: true` and push. Every "Register interest" button becomes "Sign up" and points at /signup/.

To close sign-up again, set `signupOpen: false` and push.
