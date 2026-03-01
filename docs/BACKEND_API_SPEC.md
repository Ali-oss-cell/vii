# Vii Estates – Backend API Spec (Django)

This document describes the API your Django backend should expose so the Next.js frontend can load content from the CMS instead of `lib/constants.ts`. Use it as a checklist to build the backend.

---

## 1. Base URL and auth

- **Base URL:** e.g. `https://api.yourdomain.com` or `http://localhost:8000/api`
- **Auth:** Use **JWT** or **session cookies** for admin. The frontend already has `/admin` login that calls `POST /api/admin/login` and `POST /api/admin/logout`; your Django app can provide these or you keep using Next.js API routes that proxy to Django.
- **CORS:** Allow your frontend origin (e.g. `https://viiestates.com`, `http://localhost:3000`).

---

## 2. Data models (Django)

Suggested Django models and how they map to the frontend.

### 2.1 Property

Used for: homepage listings, property detail page, featured property (one can be “featured”).

| Field        | Type        | Notes                                      |
|-------------|-------------|--------------------------------------------|
| id          | PK          | Auto                                        |
| title       | CharField   | Required                                    |
| location    | CharField   | e.g. "Sobha Hartland, Dubai"               |
| price       | CharField   | e.g. "4,200,000" (store as string for AED) |
| currency    | CharField   | Default "AED"                               |
| bedrooms    | IntegerField| Required                                    |
| bathrooms   | IntegerField| Required                                    |
| sqft        | CharField   | e.g. "6,200"                                |
| category    | CharField   | Choices: "Off Plan", "Ready", "Apartment"   |
| featured    | BooleanField| Default False (one can be featured)         |
| image       | ImageField/URL | Main listing image URL or upload         |
| hero_image  | ImageField/URL | Optional, for detail page hero            |
| description | TextField   | Optional                                    |
| highlights  | JSONField   | List of strings, optional                   |
| lat         | FloatField  | Optional, for map                           |
| lng         | FloatField  | Optional                                    |
| order       | IntegerField| For manual ordering (optional)              |
| is_published| BooleanField| Default True                                |
| created_at  | DateTimeField | auto_now_add=True                         |
| updated_at  | DateTimeField | auto_now=True                             |

### 2.2 Area

Used for: “Popular Areas” section and area detail pages (`/area/[slug]`).

| Field       | Type        | Notes                          |
|------------|-------------|---------------------------------|
| id         | PK          | Auto                            |
| name       | CharField   | e.g. "Central Park"             |
| slug       | SlugField   | Unique, e.g. "central-park"      |
| properties | IntegerField| Count or manual number          |
| tagline    | CharField   | Short tagline                   |
| image      | ImageField/URL | Card image                   |
| hero_image | ImageField/URL | Detail page hero             |
| description| TextField   | Long text for area page         |
| highlights | JSONField   | List of strings                 |
| lat        | FloatField  | For map                         |
| lng        | FloatField  | For map                         |
| order      | IntegerField| Display order                   |
| is_published | BooleanField | Default True                  |
| created_at | DateTimeField | auto_now_add=True            |
| updated_at | DateTimeField | auto_now=True                |

### 2.3 Partner

Used for: partners marquee on homepage.

| Field       | Type        | Notes                          |
|------------|-------------|---------------------------------|
| id         | PK          | Auto                            |
| name       | CharField   | e.g. "DAMAC", "EMAAR"           |
| description| TextField   | Optional, for tooltip/card      |
| logo       | ImageField/URL | Optional, partner logo       |
| order      | IntegerField| Display order in marquee        |
| is_active  | BooleanField| Default True                    |
| created_at | DateTimeField | auto_now_add=True            |
| updated_at | DateTimeField | auto_now=True                |

### 2.4 Testimonial

| Field     | Type         | Notes                    |
|----------|--------------|--------------------------|
| id       | PK           | Auto                     |
| name     | CharField    | Client name              |
| role     | CharField    | e.g. "Property Investor" |
| location | CharField    | e.g. "Dubai, UAE"        |
| quote    | TextField    | Required                 |
| rating   | IntegerField | 1–5                      |
| image    | ImageField/URL| Avatar                   |
| featured | BooleanField | Default False            |
| order    | IntegerField | Display order            |
| is_published | BooleanField | Default True          |
| created_at | DateTimeField | auto_now_add=True     |
| updated_at | DateTimeField | auto_now=True         |

### 2.5 BlogPost

Used for: blog list and blog detail (`/blog/[slug]`).

| Field    | Type         | Notes                          |
|---------|--------------|---------------------------------|
| id      | PK           | Auto                            |
| slug    | SlugField    | Unique, e.g. "off-plan-vs-ready"|
| title   | CharField    | Required                        |
| excerpt | TextField    | Short summary                   |
| body    | TextField/JSONField | Paragraphs as array or rich text |
| category| CharField    | e.g. "Investment", "Market Guide"|
| date    | DateField    | Publication date                |
| read_time | CharField  | e.g. "5 min"                    |
| image   | ImageField/URL | Featured image                |
| author_name  | CharField | e.g. "Vii Estates"            |
| author_role  | CharField | e.g. "Market Insights"        |
| author_avatar | ImageField/URL | Optional                    |
| is_published | BooleanField | Default True                 |
| created_at | DateTimeField | auto_now_add=True            |
| updated_at | DateTimeField | auto_now=True                |

### 2.6 FaqItem

| Field    | Type        | Notes                    |
|----------|-------------|--------------------------|
| id       | PK          | Auto                     |
| question | CharField/TextField | Required          |
| answer   | TextField   | Required                 |
| category | CharField   | e.g. "Buying", "Finance" |
| order    | IntegerField| Display order            |
| is_published | BooleanField | Default True         |
| created_at | DateTimeField | auto_now_add=True     |
| updated_at | DateTimeField | auto_now=True         |

### 2.7 AboutPage (singleton / JSON config)

Either one model with key-value or a single “AboutPage” model with sections as JSON or separate fields.

Suggested single model:

| Field   | Type      | Notes                                  |
|--------|-----------|----------------------------------------|
| id     | PK        | Auto (only one row)                    |
| hero_title | CharField | e.g. "Your trusted partner..."     |
| hero_subtitle | CharField |                             |
| story_title | CharField | "Our Story"                        |
| story_paragraphs | JSONField | List of strings              |
| mission_title | CharField | "Our Mission"                    |
| mission_text | TextField |                               |
| values | JSONField  | List of { title, description, icon }   |
| stats  | JSONField  | List of { value, label }               |
| updated_at | DateTimeField | auto_now=True                    |

### 2.8 Settings / SiteConfig (optional)

For hero image, footer links, social links, meta. Can be key-value or one model with fields.

| Field         | Type      | Notes                    |
|---------------|-----------|--------------------------|
| key           | CharField | e.g. "hero_image", "footer_company" |
| value         | TextField/JSONField | URL or JSON array of { label, href } |
| updated_at    | DateTimeField | auto_now=True        |

### 2.9 SEO (backend-driven metadata)

So you can **update titles, descriptions, and OG images from the backend** without redeploying the frontend.

**Option A – Single SEO model (recommended):** one row for site-wide defaults + optional per-page overrides stored as JSON.

| Field            | Type        | Notes |
|------------------|-------------|--------|
| id               | PK          | Auto |
| site_name        | CharField   | e.g. "Vii Estates" |
| default_title    | CharField   | e.g. "Vii Estates \| Luxury Real Estate Dubai" |
| default_description | TextField | Default meta description |
| site_url         | CharField   | e.g. "https://viiestates.com" (for canonical, OG) |
| og_image         | ImageField/URL | Default share image |
| twitter_handle   | CharField   | Optional, e.g. "@viiestates" |
| page_seo         | JSONField   | Optional: `{ "about": { "title", "description", "og_image" }, "blog": {...}, "faq": {...}, "testimonials": {...} }` for static pages |
| schema_json      | TextField   | Optional: full JSON-LD for RealEstateAgent (or leave frontend default) |
| updated_at       | DateTimeField | auto_now=True |

**Option B – Separate model for per-page SEO:** e.g. `PageSeo` with `path` (e.g. "about", "blog", "faq", "testimonials"), `title`, `description`, `og_image`. Default SEO stays in Settings/SeoSettings.

**Optional per-entity overrides (for dynamic pages):**  
On **Property**, **Area**, **BlogPost** you can add optional fields:

- `meta_title` (CharField, optional) – overrides using `title` / `name` in `<title>` and OG.
- `meta_description` (TextField, optional) – overrides using `description` / `excerpt` in meta.
- `og_image` (ImageField/URL, optional) – overrides share image for that page.

If these are null, the frontend uses the entity’s normal title/description/image for SEO.

---

## 3. API endpoints

Use **REST** or **JSON** responses. All list endpoints should return **published** items only unless noted (admin).

### 3.1 Public (no auth)

- **GET /api/properties/**  
  List properties.  
  Query: `?category=Off Plan|Ready|Apartment`, `?featured=true`.  
  Response: `{ "results": [ { "id", "title", "location", "price", "currency", "bedrooms", "bathrooms", "sqft", "category", "featured", "image", "hero_image", "description", "highlights", "lat", "lng" }, ... ] }`

- **GET /api/properties/:id/**  
  Single property. Same shape as one item above.

- **GET /api/areas/**  
  List areas.  
  Response: `{ "results": [ { "id", "name", "slug", "properties", "tagline", "image", "hero_image", "description", "highlights", "lat", "lng" }, ... ] }`

- **GET /api/areas/:slug/**  
  Single area by slug. Same shape.

- **GET /api/partners/**  
  List partners (active, ordered).  
  Response: `{ "results": [ { "id", "name", "description", "logo" }, ... ] }`

- **GET /api/testimonials/**  
  List testimonials.  
  Query: `?featured=true` optional.  
  Response: `{ "results": [ { "id", "name", "role", "location", "quote", "rating", "image", "featured" }, ... ] }`

- **GET /api/blog/**  
  List blog posts (newest first).  
  Response: `{ "results": [ { "id", "slug", "title", "excerpt", "category", "date", "read_time", "image", "author": { "name", "role", "avatar" } }, ... ] }`

- **GET /api/blog/:slug/**  
  Single post. Include `body` (array of strings or rich text). Same author shape.

- **GET /api/faq/**  
  List FAQ items.  
  Query: `?category=Buying` optional.  
  Response: `{ "results": [ { "id", "question", "answer", "category" }, ... ] }`

- **GET /api/about/**  
  About page content (singleton).  
  Response: `{ "hero": { "title", "subtitle" }, "story": { "title", "paragraphs" }, "mission": { "title", "text" }, "values": [...], "stats": [...] }`

- **GET /api/settings/** (optional)  
  Site config (hero image URL, footer links, social links).  
  Response: `{ "hero_image": "...", "footer_links": { "company": [...], "services": [...], "support": [...] }, "social_links": [...] }`

- **GET /api/seo/**  
  **Backend-driven SEO** – used by the frontend for default metadata and per-page overrides.  
  Response:  
  `{ "site_name": "Vii Estates", "default_title": "Vii Estates | Luxury Real Estate Dubai", "default_description": "...", "site_url": "https://viiestates.com", "og_image": "https://...", "twitter_handle": "@viiestates", "page_seo": { "about": { "title": "About Us — Vii Estates | ...", "description": "...", "og_image": "..." }, "blog": {...}, "faq": {...}, "testimonials": {...} }, "schema_json": "..." }`  
  All fields optional; frontend falls back to current hardcoded values if missing.  
  **Admin:** **GET /api/admin/seo/**, **PUT/PATCH /api/admin/seo/** to update from the dashboard.

### 3.2 Featured property

Either:

- **GET /api/featured-property/**  
  Returns the one property marked `featured=true`.  
  Response: same as one property object.

Or re-use **GET /api/properties/?featured=true** and let the frontend take the first.

### 3.3 Admin (auth required)

Use token in header: `Authorization: Bearer <token>` or session cookie, and return 401 when not authenticated.

- **POST /api/admin/login/**  
  Body: `{ "username", "password" }` or `{ "email", "password" }`.  
  Response: `{ "token": "..." }` or set session cookie.

- **POST /api/admin/logout/**  
  Invalidate session/token. Response: 204 or 200.

- **CRUD for each entity** (optional but recommended):
  - Properties: **GET/POST /api/admin/properties/**, **GET/PUT/PATCH/DELETE /api/admin/properties/:id/**
  - Areas: **GET/POST /api/admin/areas/**, **GET/PUT/PATCH/DELETE /api/admin/areas/:id/**
  - Partners: **GET/POST /api/admin/partners/**, **GET/PUT/PATCH/DELETE /api/admin/partners/:id/**
  - Testimonials: **GET/POST /api/admin/testimonials/**, **GET/PUT/PATCH/DELETE /api/admin/testimonials/:id/**
  - Blog: **GET/POST /api/admin/blog/**, **GET/PUT/PATCH/DELETE /api/admin/blog/:id/**
  - FAQ: **GET/POST /api/admin/faq/**, **GET/PUT/PATCH/DELETE /api/admin/faq/:id/**
  - About: **GET /api/admin/about/**, **PUT/PATCH /api/admin/about/**
  - Settings: **GET /api/admin/settings/**, **PUT/PATCH /api/admin/settings/** (if you use a settings model)

Use the same JSON shapes as the public GET responses for create/update (send only fields that are editable).

### 3.4 File uploads

For images (property, area, partner, testimonial, blog, about):

- Option A: **Multipart form** on create/update, e.g. `POST /api/admin/properties/` with `image`, `hero_image` as files. Response includes uploaded URL or path.
- Option B: **Presigned URL**: backend returns a URL where the frontend uploads the file (e.g. S3), then frontend sends the final URL in the property/partner/etc. payload.

---

## 4. Response shapes (match frontend types)

So the Next.js app can drop-in replace `constants.ts`, keep these shapes aligned.

- **Property:**  
  `id`, `title`, `location`, `price`, `currency`, `bedrooms`, `bathrooms`, `sqft`, `category`, `featured`, `image`, `hero_image` (or `heroImage` if you use camelCase in API), `description`, `highlights`, `lat`, `lng`

- **Area:**  
  `id`, `name`, `slug`, `properties`, `tagline`, `image`, `hero_image`, `description`, `highlights`, `lat`, `lng`

- **Partner:**  
  `id`, `name`, `description`, `logo`, `order`

- **Testimonial:**  
  `id`, `name`, `role`, `location`, `quote`, `rating`, `image`, `featured`

- **BlogPost:**  
  `id`, `slug`, `title`, `excerpt`, `body` (array of strings), `category`, `date`, `read_time`, `image`, `author`: `{ name, role, avatar }`

- **FaqItem:**  
  `id`, `question`, `answer`, `category`

- **About:**  
  `hero`, `story`, `mission`, `values`, `stats` as in current `aboutPage` in constants.

- **SEO:**  
  `site_name`, `default_title`, `default_description`, `site_url`, `og_image`, `twitter_handle`, `page_seo` (object keyed by page path), `schema_json` (optional string).  
  For entities (Property, Area, BlogPost), optional: `meta_title`, `meta_description`, `og_image` to override default SEO for that page.

You can use **snake_case** in Django/DRF and convert to **camelCase** in the frontend if you prefer.

---

## 5. Django project layout (suggested)

```
your_project/
  config/           # Django project settings
    settings.py
    urls.py
  core/             # Shared utils, auth
  properties/
    models.py       # Property
    serializers.py
    views.py
    urls.py
  areas/
    models.py       # Area
    ...
  partners/
    models.py       # Partner
    ...
  testimonials/
    ...
  blog/
    models.py       # BlogPost
    ...
  faq/
    models.py       # FaqItem
    ...
  about/
    models.py       # AboutPage (singleton)
    ...
  settings_site/    # Optional: SiteConfig / key-value
```

Use **Django REST framework (DRF)** for serializers, ViewSets, and routing. Use **django-cors-headers** for CORS. For auth: **djangorestframework-simplejwt** (JWT) or session auth.

---

## 6. Connecting the Next.js frontend

1. Add **env**: `NEXT_PUBLIC_API_URL=https://api.yourdomain.com` (or your Django URL).
2. Create a small **API client** (e.g. `lib/api.ts`) that uses `fetch(NEXT_PUBLIC_API_URL + '/api/properties/')` etc.
3. Replace data loading in:
   - Pages that read from `constants`: fetch from API in server components or in `getData()` and pass as props.
   - Keep `lib/constants.ts` as **fallback** for development or when API is down (optional).
4. Admin dashboard: point “Manage properties”, “Manage partners”, etc. to your Django admin API (or build a small Django admin UI and keep Next.js admin for login only).

---

## 7. Checklist summary

| Area           | Model(s)   | Public endpoints              | Admin (optional)   |
|----------------|------------|-------------------------------|--------------------|
| Properties     | Property   | GET list, GET by id           | CRUD               |
| Featured       | Property   | GET featured (or from list)   | Set one featured   |
| Areas          | Area       | GET list, GET by slug         | CRUD               |
| Partners       | Partner    | GET list                      | CRUD               |
| Testimonials   | Testimonial| GET list                      | CRUD               |
| Blog           | BlogPost   | GET list, GET by slug         | CRUD               |
| FAQ            | FaqItem    | GET list                      | CRUD               |
| About          | AboutPage  | GET one                       | PUT/PATCH          |
| Settings       | SiteConfig | GET (optional)                | PUT/PATCH          |
| **SEO**        | **SeoSettings** | **GET /api/seo/**         | **GET/PUT/PATCH /api/admin/seo/** |
| Auth           | User       | -                             | POST login/logout  |

Once these endpoints and shapes are in place, you can switch the frontend from constants to the Django API and use the same doc to implement the backend.
