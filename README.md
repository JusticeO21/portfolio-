# 👋 I'm Justice Owusu  
*Full-Stack JavaScript Developer*

As a full-stack JavaScript developer with AWS Cloud Practitioner certification, I craft clean, scalable applications that delight users and help businesses grow.  
Currently work at Amalitech as a Front end engineer  
Reach me at: [LinkedIn](your-linkedin-url) | [Email](mailto:your-email)  

### 🛠️ Tech Stack

**Frontend**  
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white) ![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)  
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)  
![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)

**Backend**  
![NodeJS](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white) ![GraphQL](https://img.shields.io/badge/GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white) ![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)  
![Django](https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white) ![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white) ![Stripe](https://img.shields.io/badge/Stripe-008CDD?style=for-the-badge&logo=stripe&logoColor=white)

**Database & CMS**  
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white) ![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white) ![Contentful](https://img.shields.io/badge/Contentful-2478CC?style=for-the-badge&logo=contentful&logoColor=white)

**E-commerce & Tools**  
![Commerce Layer](https://img.shields.io/badge/Commerce_Layer-FF6900?style=for-the-badge&logoColor=white) ![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white) ![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)  
![Jira](https://img.shields.io/badge/Jira-0052CC?style=for-the-badge&logo=jira&logoColor=white) ![Storybook](https://img.shields.io/badge/Storybook-FF4785?style=for-the-badge&logo=storybook&logoColor=white)  

---

### 🔄 Contentful revalidation webhook

Publishing in Contentful refreshes the site instantly via `POST /api/revalidate` (the 5-minute `revalidate` in `app/page.tsx` stays as a fallback).

1. Add `CONTENTFUL_REVALIDATE_SECRET` (any long random string) to `.env.local` and to your hosting provider's environment variables.
2. In Contentful, go to **Settings → Webhooks → Add Webhook**:
   - **URL:** `POST https://justiceowusu.com/api/revalidate`
   - **Triggers:** Entry and Asset → Publish, Unpublish, Delete
   - **Headers:** add a *secret header* `x-revalidate-secret` with the same value as `CONTENTFUL_REVALIDATE_SECRET`
3. Save, publish any entry, and check the webhook's **Activity log** for a `200` response.
