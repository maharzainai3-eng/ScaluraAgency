# Scalura Agency — GoHighLevel (GHL) Production Setup Guide
*Complete Snapshot Blueprint: Automations, Pipelines, Triggers, SMS Scripts & Canada/Medical Compliance*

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

### Workflow 5: Canadian & Medical BAA Compliance Protocol
* **Jurisdiction Guidelines:**
  * **Canada:** PIPEDA / provincial health privacy regulations (PHIPA in Ontario, PIPA in BC/Alberta).
  * **United States:** HIPAA BAA requirement.
* **Operational Rule:**
  1. Do NOT collect patient symptoms, diagnoses, or OHIP/insurance details via GHL intake forms.
  2. Intake forms strictly collect: **Full Name**, **Callback Number**, **Preferred Consultation Window**, and **General Department** (e.g., Dental Hygiene vs Cosmetic vs General Inquiry).
  3. All clinical medical records remain stored strictly within the clinic’s certified EMR/PMS (e.g., Dentrix, Tracker, Jane App, Oscar).
  4. WhatsApp Business API integration (via Twilio/GHL) uses end-to-end encryption for conversational scheduling only.

---

## 4. Custom Values to Define in GHL
Navigate to `Settings` -> `Custom Values` and populate:
- `{{custom_values.agency_name}}`: Scalura
- `{{custom_values.agency_phone}}`: 1(813) 796-7646
- `{{custom_values.calendar_link}}`: https://go.scalura.com/book
- `{{custom_values.founder_video_url}}`: Link to Zain's founder video
- `{{custom_values.google_review_link}}`: https://g.page/r/.../review

---

*Scalura GHL Systems Blueprint v1.0 — November 2026*
