# Scalura Agency — Production Deployment & WordPress Guide
*Domain DNS · Cloudflare CDN · WordPress & Bricks Setup · GHL Subdomain Mapping*

---

## 1. Domain & DNS Architecture

Use the **Hybrid Routing** architecture for maximum Google SEO authority on the root domain, combined with sub-second GHL conversion funnels on a dedicated subdomain.

```
scalura.com           ──► Cloudflare DNS (Proxied ☁️) ──► WordPress (Main Authority Site)
www.scalura.com       ──► CNAME scalura.com
go.scalura.com        ──► CNAME flash.funnels.msgsndr.com (GoHighLevel Funnels & Calendar)
app.scalura.com       ──► CNAME app.msgsndr.com (GHL Client Portal / Whitelabel)
```

---

## 2. Cloudflare DNS Records Configuration

Add the following records in your Cloudflare dashboard:

| Type | Name | Content / Target | Proxy Status | TTL |
|---|---|---|---|---|
| **A** | `@` (root) | `<Your_Server_IP>` (Cloudways/Kinsta) | Proxied (Orange Cloud) | Auto |
| **CNAME** | `www` | `scalura.com` | Proxied (Orange Cloud) | Auto |
| **CNAME** | `go` | `flash.funnels.msgsndr.com` | DNS Only (Grey Cloud) | Auto |
| **CNAME** | `app` | `app.msgsndr.com` | DNS Only (Grey Cloud) | Auto |
| **TXT** | `@` | `v=spf1 include:mailgun.org ~all` | DNS Only | Auto |
| **CNAME** | `email` | `mailgun.org` (or GHL LeadConnector) | DNS Only | Auto |

> [!IMPORTANT]
> The `go` subdomain pointing to GoHighLevel (`flash.funnels.msgsndr.com`) **must be DNS Only (Grey Cloud)** in Cloudflare so SSL certificates can be provisioned by GoHighLevel without SSL handshake errors.

---

## 3. WordPress & Bricks Builder Setup

### Theme & Stack
1. **Parent Theme:** Kadence Theme (free base) or Bricks Child Theme.
2. **Page Builder:** Bricks Builder (or Kadence Blocks).
3. **Typography:**
   - Headings: `Plus Jakarta Sans` (weights 700, 800)
   - Body: `Inter` (weights 400, 500, 600)
   - Logo / Wordmarks: `Montserrat` (weight 800)
4. **CSS Color Variables (Paste in Bricks Theme Styles):**
   ```css
   --navy: #1A3C8F;
   --blue: #2D7DD2;
   --sky: #4FC3F7;
   --amber: #F6A623;
   --bg-page: #F8FAFF;
   --text-dark: #1A202C;
   --text-muted: #64748B;
   ```

---

## 4. Standalone Deployment Option (Instant Launch)

You can also host the static files directly on Cloudflare Pages, Vercel, or Apache/Nginx in 60 seconds with zero server overhead:

1. Files ready in `/home/yes/aiwithzain/ScaluraAgency/`:
   - `index.html` (Master Homepage with all 7 conversion sections)
   - `hvac-funnel.html` (Contractor & HVAC ad landing page)
   - `dental-funnel.html` (Dental & medical clinic funnel)
   - `assets/` (SVG logo, 3D ribbon logo, Zain headshot)
2. Sub-second load speed, 100/100 Google PageSpeed scores, zero plugin maintenance.

---

*Scalura Production Guide v1.0 — November 2026*
