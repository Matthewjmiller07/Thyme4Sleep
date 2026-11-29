I'm logged into Brevo (app.brevo.com) for my business, Thyme4Sleep. Please build 4 automation workflows under Automations, using email templates that already exist. Don't create or edit any templates.

Everything you need already exists:
- Lists: Leads (#3), Reset to Rest buyers (#4), Calm Nights buyers (#5), 1:1 clients (#6), Personalized support (#7)
- Contact attribute SNAPSHOT (values: a, d, t, c, or empty)
- 24 active email templates, named "1 Welcome · …", "2 Reset to Rest · …", "3 Calm Nights · …", "4 Support · …"

For every "Send an email" step, choose the template by its exact name. Leave the sender and subject as they are in the template.

Before building anything, check the Automations list. If a workflow with the same name already exists, don't make a duplicate: tell me instead.

=====================================================
WORKFLOW 1: "Thyme4Sleep · 1 Welcome"
=====================================================
Entry: contact is added to the list "Leads" (#3).

1. Send email "1 Welcome · 0 · Day 0 · Instantly"
2. Wait 1 day. Send "1 Welcome · 1 · Day 1"
3. Wait 1 day. Send "1 Welcome · 2 · Day 2"
4. Wait 1 day. Then split on the contact attribute SNAPSHOT (use chained if/else conditions if needed):
   - SNAPSHOT equals "a": if the contact is in list "Calm Nights buyers" (#5), send "1 Welcome · 3-n · Day 3 · No quiz taken"; otherwise send "1 Welcome · 3-a · Day 3 · The Connected Sleeper"
   - SNAPSHOT equals "d": if the contact is in list "Reset to Rest buyers" (#4), send "1 Welcome · 3-n · Day 3 · No quiz taken"; otherwise send "1 Welcome · 3-d · Day 3 · The Disrupted Sleeper"
   - SNAPSHOT equals "t": send "1 Welcome · 3-t · Day 3 · The Out-of-Rhythm Sleeper"
   - SNAPSHOT equals "c": send "1 Welcome · 3-c · Day 3 · The Needs-a-Specialist Sleeper"
   - anything else (empty): send "1 Welcome · 3-n · Day 3 · No quiz taken"
5. All branches then: wait 2 days. If the contact is in any of the lists #4, #5 or #6, end the workflow. Otherwise send "1 Welcome · 4 · Day 5".

=====================================================
WORKFLOW 2: "Thyme4Sleep · 2 Reset to Rest"
=====================================================
Entry: contact is added to the list "Reset to Rest buyers" (#4).

1. Send "2 Reset to Rest · 0 · Purchase · Instantly"
2. Wait 3 days. Send "2 Reset to Rest · 1 · Purchase + 3 days"
3. Wait 4 days. If the contact is in list "Calm Nights buyers" (#5), skip this email; otherwise send "2 Reset to Rest · 2 · Purchase + 7 days"
4. Wait 5 days. Send "2 Reset to Rest · 3 · Purchase + 12 days"
5. Wait 4 days. If the contact is in list "1:1 clients" (#6), end; otherwise send "2 Reset to Rest · 4 · Purchase + 16 days"

=====================================================
WORKFLOW 3: "Thyme4Sleep · 3 Calm Nights"
=====================================================
Entry: contact is added to the list "Calm Nights buyers" (#5).

The check-in emails have answer buttons. Their links contain "s=support", "s=guidance", "s=adjust" or "s=on-track". Where a step says "clicked", use Brevo's condition for clicking a specific link in that email.

1. Send "3 Calm Nights · 0 · Purchase · Instantly"
2. Wait 1 day. If the contact clicked the link containing "s=support" OR "s=guidance" in that email, add them to list "Personalized support" (#7). If they clicked "s=support", end this workflow; otherwise continue.
3. Wait 1 day. Send "3 Calm Nights · 1 · Purchase + 2 days"
4. Wait 4 days. Send "3 Calm Nights · 2 · Night 4"
5. Wait 1 day. If the contact clicked "s=support" or "s=guidance" in the Night 4 email, add them to list #7 (but keep going in this workflow).
6. Wait 2 days. Send "3 Calm Nights · 3 · Night 7"
7. Wait 1 day. Then:
   - If they clicked "s=support" or "s=guidance" in the Night 7 email: add to list #7 and end this workflow.
   - If they clicked "s=adjust" in BOTH the Night 4 and Night 7 emails: add to list #7 (keep going).
   - If they clicked none of the four answer links in the Night 7 email: send "3 Calm Nights · 4 · Night 7 + 1 day · only if no check-in click"
8. Wait 6 days. If the contact is in list #7, end; otherwise send "3 Calm Nights · 5 · Night 14"
9. Wait 1 day. If they clicked "s=support", "s=guidance" or "s=adjust" in the Night 14 email, add to list #7 and end.
10. If they clicked "s=on-track" in the Night 14 email: wait 6 days, then send "3 Calm Nights · 6 · Night 21 · tag cn-success only". Otherwise end.

=====================================================
WORKFLOW 4: "Thyme4Sleep · 4 Personalized support"
=====================================================
Entry: contact is added to the list "Personalized support" (#7).

1. Send "4 Support · 0 · Tag cn-support · Instantly"
2. Wait 2 days. If the contact is in list "1:1 clients" (#6), end; otherwise send "4 Support · 1 · Tag cn-support + 2 days"
3. Wait 3 days. If in list #6, end; otherwise send "4 Support · 2 · Tag cn-support + 5 days"

=====================================================
SETTINGS FOR ALL FOUR
=====================================================
- A contact should be able to enter each workflow only once.
- Send at any time of day (no special time windows needed).
- When each workflow is fully built and saved, activate it.

RULES
- Don't send any test emails or campaigns.
- Don't add, remove or edit any contacts by hand, and don't change any lists, attributes, templates, senders or settings.
- Don't upgrade the plan, start trials or enter payment details. If Brevo says a step needs a paid plan, stop and tell me which step.
- If Brevo doesn't offer a condition exactly as described (for example, clicking a specific link), choose the closest option, write down what you used, and keep going.
- When finished, give me a short report per workflow: what was built, anything you had to do differently, and whether it's active.
