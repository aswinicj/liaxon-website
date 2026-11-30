# Liaxon Consulting – React (frontend) + Python Flask (backend)

## Project structure
```
liaxon/
├── frontend/                     React + Vite
│   ├── public/team/              optional self-hosted team photos (see 'Team photos' below)
│   └── src/
│       ├── main.jsx              entry (imports all CSS)
│       ├── App.jsx               routes: / Home, /about, /solutions, /careers, /contact
│       ├── layouts/MainLayout.jsx
│       ├── components/           Navbar, Footer, Reveal (scroll animation), ScrollProgress, ContactForm,
│       │                         ContactInfo, PageHeader, CtaBand, SafeImg, Person, SectionBadge, Icons
│       ├── pages/
│       │   ├── Home/             Home.jsx + sections/ Hero, AboutSection, ServicesSection, ContactSection
│       │   ├── About/            About.jsx + sections/ Intro, Story, VisionMission, Values, People, VisitOffice
│       │   ├── Solutions/        Solutions.jsx + sections/ ServiceList, WhoWeHelp
│       │   ├── Contact/          Contact.jsx + sections/ MapEmbed
│       │   └── Careers/          Careers.jsx
│       ├── data/                 company.js (phone/email/address), navigation.js, home.js, about.js, solutions.js, careers.js
│       ├── services/api.js       calls to the Python backend
│       ├── utils/scroll.js
│       ├── styles/               base, navbar, home-*, about-page, footer, pages-extra, animations, responsive (.css)
│       └── assets/               logo.png, hero.jpg, about.jpg
├── backend/                      Python Flask
│   ├── run.py                    dev server      (python run.py)
│   ├── wsgi.py                   production      (gunicorn wsgi:app)
│   ├── requirements.txt, .env.example
│   └── app/
│       ├── __init__.py           app factory
│       ├── config.py, db.py      settings + SQLite
│       ├── routes/api.py         POST /api/contact
│       ├── routes/admin.py       /admin dashboard (login, search, read/unread, delete, CSV)
│       ├── routes/site.py        serves the React build
│       └── templates/admin/      admin UI (HTML templates)
├── Dockerfile, docker-compose.yml
└── README.md
```

## Run locally
Backend (terminal 1)
```
cd backend
python -m venv venv && source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env                                  # set SECRET_KEY, ADMIN_PASSWORD
python run.py                                         # http://localhost:5000
```
Frontend (terminal 2)
```
cd frontend
npm install
npm run dev                                           # http://localhost:5173 (proxies /api to :5000)
```
Website contact form -> saved in database -> visible at http://localhost:5000/admin

## Deploy (one server, site + admin together)
```
docker compose up -d --build        # http://SERVER_IP:8000
```
Edit SECRET_KEY and ADMIN_PASSWORD in docker-compose.yml first. Put Nginx/Caddy with HTTPS in front for liaxon.in.

Without Docker (Ubuntu):
```
cd frontend && npm install && npm run build
cd ../backend && pip install -r requirements.txt
gunicorn -w 2 -b 127.0.0.1:8000 wsgi:app
```
Nginx: `location / { proxy_pass http://127.0.0.1:8000; }`

Render / Railway: use the Dockerfile, add a persistent disk at `/data`, set SECRET_KEY, ADMIN_USERNAME, ADMIN_PASSWORD.

## Edit content
Phone, email, address, hours: `frontend/src/data/company.js`.

## Team photos
Photos load from the original website (URLs in `src/data/about.js`). If those links ever change, or you want to self-host,
save the images in `frontend/public/team/` as `<slug>.webp` (or .jpg) - your file is used first:
`founder`, `riya-max-m`, `altrin-mano-j-n`, `aaxily-j-n-bobiya`, `minisha`, `arunmozhi`, `pragal`, `hirthick`.
If no photo loads, initials are shown.

## Animations
`components/Reveal.jsx` (fade/slide/zoom on scroll), sticky navbar that shrinks + gets a shadow on scroll with an animated
active-link underline, scroll-progress bar, back-to-top button, hero entrance, blob/card hover effects, page fade-in.
All disabled automatically for users who prefer reduced motion. CSS: `src/styles/animations.css`, `navbar.css`.

## Draft content to review
`src/data/solutions.js` (service bullet points) and `src/data/careers.js` are draft copy - edit with your real text.
