# Scalura Agency — GoHighLevel (GHL) Production Setup Guide
*Complete Snapshot Blueprint: Automations, Pipelines, Triggers, SMS Scripts & Scheduling Intake*

---

## 1. Agency Sub-Account Architecture

For Scalura and all client sub-accounts, configure the following core settings:

### Company Info & Number Configuration
- **Agency Twilio / LeadConnector Phone:** `1(813) 796-7646`
- **A2P 10DLC Registration:** Brand registration (Sole Proprietor or Standard Brand) + Campaign registration ("Customer Care & Lead Response").
- **Call Recording:** Enabled on all incoming numbers with automated compliance whisper ("This call may be recorded for quality and training purposes").
- **Timezone:** Match client operating region (e.g., EST / CST / PST).

---

## 2. Core Pipelines & Deal Stages

### Pipeline 1: Contractor & HVAC Estimate Engine
1. **New Lead (Uncontacted)** — Form submit or missed call received
2. **Contacted / 2-Way Texting Active** — Lead replied to SMS or AI bot
3. **Estimate Scheduled** — Appointment booked on calendar
4. **Estimate Completed / Proposal Sent** — Tech visited, quote delivered
5. **Job Won (Closed)** — Contract signed / deposit paid (Triggers Review Engine)
6. **Job Lost / Nurture** — Lost deal / seasonal cold nurture

### Pipeline 2: Healthcare & Dental Consultation Pipeline
1. **Inquiry Received** — Website form, chat widget, or WhatsApp inquiry
2. **Triage / Qualification** — Patient intake intent verified (Procedure needed)
3. **Consultation Booked** — Reserved in calendar
4. **Consultation Attended** — Patient visited clinic
5. **Treatment Plan Accepted** — High-ticket treatment agreed (Implant, Invisalign, etc.)
6. **Completed / Review Triggered** — Post-appointment follow-up sent

---

## 3. The 5 Core Automations (Copy & Logic)

### Workflow 1: Missed-Call Instant AI Text-Back (<30 Seconds)
* **Trigger:** `Call Status` -> `Call Direction: Inbound` -> `Call Status: Missed, Busy, No Answer`
* **Condition:** Wait 15 seconds (prevents sending if caller immediately redials)
* **Action 1 (SMS to Caller):**
  > "Hey there! This is Scalura with [Business Name]. I just missed your call while assisting another client on a job. How can I help you today? Reply here or tap to schedule a quick call: {{custom_values.calendar_link}}"
* **Action 2 (Internal Notification):**
  > Send in-app notification & SMS to Admin: "🚨 MISSED CALL from {{contact.phone}}! Automated text-back sent."
* **Action 3:** Create opportunity in `New Lead` stage.

---

### Workflow 2: Speed-to-Lead Form Inbound Engine
* **Trigger:** `Form Submitted` (Scalura Audit Form, HVAC Quote Form, or Dental Intake)
* **Action 1 (SMS to Lead - Immediate):**
  > "Hi {{contact.first_name}}, thanks for requesting an audit from Scalura! I'm reviewing your request right now. What is the single biggest bottleneck in your business this week?"
* **Action 2 (Internal Team Alert):**
  > SMS to `1(813) 796-7646`: "🔥 NEW LEAD: {{contact.name}} - {{contact.phone}} - Value: {{contact.custom_fields.monthly_revenue}}"
* **Action 3 (Opportunity Stage):** Move to `New Lead (Uncontacted)`.
* **Action 4:** If no response in 10 minutes -> Send follow-up email with founder video link.

---

### Workflow 3: Automated 5-Star Google Review Engine
* **Trigger:** `Opportunity Stage Changed` -> `Job Won / Completed`
* **Wait:** 2 Hours (timing is optimal for contractor completion / clinic departure)
* **Action 1 (SMS to Customer):**
  > "Hi {{contact.first_name}}, thank you for choosing [Business Name] today! We take huge pride in our work. Would you mind leaving us a quick 60-second review on Google? It means the world to our team: {{custom_values.google_review_link}}"
* **Wait:** 48 Hours
* **Condition:** Has contact clicked review link?
  * **No:** Send gentle nudge SMS: "Hey {{contact.first_name}}, just checking if everything went smoothly with your service? If so, here's that review link: {{custom_values.google_review_link}} - thank you!"

---

### Workflow 4: Appointment Confirmation & BAMFAM No-Show Killer
* **Trigger:** `Appointment Status` -> `Status: Confirmed`
* **Action 1 (Instant SMS):**
  > "Hi {{contact.first_name}}, your strategy session with Zain at Scalura is locked in for {{appointment.start_time}}. To make this call most valuable, please have your current monthly lead numbers ready. Need to reschedule? Reply directly to this text."
* **Action 2 (24 Hours Prior - Email & SMS):**
  > Reminder with calendar invite and direct Zoom/Google Meet link.
* **Action 3 (1 Hour Prior - SMS):**
  > "Quick reminder: We're meeting in 60 minutes! Talk soon."

---

### Workflow 5: Healthcare Scheduling Intake
* **Operational Rule:**
  1. Intake forms collect scheduling details only: **Full Name**, **Callback Number**, **Preferred Consultation Window**, and **General Department** (e.g., Dental Hygiene vs Cosmetic vs General Inquiry).
  2. Do not collect symptoms, diagnoses, or insurance details in GoHighLevel forms.
  3. Follow-up messages stay limited to appointment requests, confirmations, and reminders.

---

## 4. Website lead webhook (dental and HVAC funnels)

The audit forms on `dental-funnel.html` and `hvac-funnel.html` save the lead before the booking calendar opens. Each page has one constant at the top of its script:

```js
const LEAD_WEBHOOK_URL = 'PASTE_GHL_INBOUND_WEBHOOK_URL';
```

Until that placeholder is replaced with a real `https://` webhook URL, the page stores the lead in the browser only and does not make a network call.

### Create the inbound webhook in GoHighLevel

1. Open the Scalura sub-account (or the client sub-account that should receive these audits).
2. Go to **Automation → Workflows → Create Workflow → Start from Scratch**.
3. Set the trigger to **Inbound Webhook**.
4. Copy the webhook URL GoHighLevel generates.
5. Paste that same URL over `PASTE_GHL_INBOUND_WEBHOOK_URL` in **both** `dental-funnel.html` and `hvac-funnel.html`.
6. Save and publish the workflow. Map the incoming fields, then add the actions you want (create or update the contact, add a tag, notify the team).

### Fields the site sends

JSON body, posted as `text/plain` so the browser can send it without a CORS preflight:

| Field | Dental funnel | HVAC funnel |
|---|---|---|
| `source` | `dental-funnel` | `hvac-funnel` |
| `page` | path of the page | path of the page |
| `organization` | Organization / practice name | Company name |
| `specialty` | Specialty | — |
| `trade` | — | Trade / niche |
| `phone` | Phone | Phone |
| `email` | Email | Email |
| `smsConsent` | `true` only if the optional SMS box is checked | same |
| `monthlyInquiryVolume` | Step 2, if chosen | — |
| `challenge` | — | Step 2, if chosen |
| `monthlyRevenue` | — | Step 2, if chosen |
| `savedAt` | ISO timestamp | ISO timestamp |

`smsConsent` is optional. The checkbox starts unchecked, and the visitor can book without ticking it.

The homepage booking calendar does not collect these fields first. It embeds the calendar directly, so it does not use this webhook.

---

## 5. Custom Values to Define in GHL
Navigate to `Settings` -> `Custom Values` and populate:
- `{{custom_values.agency_name}}`: Scalura
- `{{custom_values.agency_phone}}`: 1(813) 796-7646
- `{{custom_values.calendar_link}}`: https://go.scalura.com/book
- `{{custom_values.founder_video_url}}`: Link to Zain's founder video
- `{{custom_values.google_review_link}}`: https://g.page/r/.../review

---

*Scalura GHL Systems Blueprint v1.0 — November 2026*
