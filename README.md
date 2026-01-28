# TikTok Ads Creative Flow – Frontend Assignment

This is a **Next.js + TypeScript + Tailwind CSS** frontend project that simulates a **TikTok Ads creative setup flow**.

The purpose of this assignment is **not** to build a full Ads Manager.  
Instead, it demonstrates how I handle:

- OAuth integration (Authorization Code flow)
- Conditional validation logic
- Real-world API error handling
- Clear, user-friendly UX for failures and retries

This project is built with the mindset of a **real production feature under time constraints**.

---

## 🛠 Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** React Hooks
- **Backend:** Not required
- **APIs:** Mocked TikTok OAuth & Ads APIs

---

## Getting Started

### 1️ Install dependencies

```bash
npm install
```

### 2️ Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_TIKTOK_CLIENT_ID=mock_tiktok_client_id
NEXT_PUBLIC_TIKTOK_REDIRECT_URI=http://localhost:3000/oauth/callback
NEXT_PUBLIC_TIKTOK_MOCK_MODE=true
```

These values are intentionally mocked due to TikTok Ads API regional restrictions.

### 3️ Run the development server

```bash
npm run dev
```

Open **http://localhost:3000**

---

## OAuth & API Mocking

TikTok Ads APIs are geo-restricted and require business approval.  
Due to regional limitations, **OAuth token exchange and Ads API calls are mocked** in this project.

The implementation mirrors **real-world OAuth (Authorization Code flow)** and **Ads API behavior**, including:

- Expired tokens
- Missing permissions
- Geo-restriction errors (403)
- Validation errors

This approach allows demonstrating frontend architecture, UX, and error-handling without external blockers.

---

## Application Flow

1. User clicks **Connect TikTok Ads Account**
2. OAuth redirect is simulated
3. Authorization code is exchanged for an access token
4. Token is stored in `localStorage`
5. User proceeds to create an ad

---

## Ad Creation Form

| Field | Rules |
|------|------|
| Campaign Name | Required, minimum 3 characters |
| Objective | Traffic or Conversions |
| Ad Text | Required, max 100 characters |
| CTA | Required |
| Music Option | Conditional logic enforced |

---

## Music Selection Logic

### Option A: Existing Music ID
- User enters a Music ID
- ID is validated via mocked API
- Invalid IDs block submission

### Option B: Upload / Custom Music
- Upload is simulated
- Mock Music ID generated

### Option C: No Music
- Allowed only for **Traffic**
- Blocked for **Conversions**

---

## Error Handling UX

- Inline field-level errors
- Global system error banners
- No raw API error JSON shown

---

## Project Structure

```
app/
├── page.tsx
├── oauth/callback/page.tsx
components/
├── OAuthButton.tsx
├── AdForm.tsx
├── MusicSelector.tsx
├── ErrorBanner.tsx
lib/
├── tiktokApi.ts
types/
├── oauth.ts
├── ad.ts
```

---

## Author

**Saurabh Goyal**  
Frontend / Full-Stack Developer  

GitHub: https://github.com/The100god  
