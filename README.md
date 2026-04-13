<div align="center">

```
 ███████╗ █████╗ ███████╗██╗  ██╗██╗ ██████╗ ███╗   ██╗
 ██╔════╝██╔══██╗██╔════╝██║  ██║██║██╔═══██╗████╗  ██║
 █████╗  ███████║███████╗███████║██║██║   ██║██╔██╗ ██║
 ██╔══╝  ██╔══██║╚════██║██╔══██║██║██║   ██║██║╚██╗██║
 ██║     ██║  ██║███████║██║  ██║██║╚██████╔╝██║ ╚████║
 ╚═╝     ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝ ╚═════╝ ╚═╝  ╚═══╝
          H E A V E N
```

### A full e-commerce experience for fashion. Browse, discover, buy.

<br>

[![Django](https://img.shields.io/badge/Django_5-092E20?style=for-the-badge&logo=django&logoColor=white)](https://www.djangoproject.com/)
[![Python](https://img.shields.io/badge/Python_3-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/)

<br>

[Features](#what-it-does) · [Stack](#tech-stack) · [Run It](#getting-started)

---

</div>

## Why I built this

Most e-commerce tutorials stop at the CRUD layer. I wanted to build something end-to-end — product catalog, image uploads, basket, checkout flow — and actually understand what a production Django e-commerce site looks like under the hood.

Fashion Heaven is the result. A real working store where you can browse clothes, add items to a cart, and go through checkout. Built without any e-commerce framework so I could learn every piece myself.

## What it does

**Product catalog** — browse clothing by category. Each product has photos, sizes, price, and a description.

**Product pages** — dedicated page per item with image gallery and size selector.

**Cart** — add and remove items, quantities update live.

**Checkout flow** — complete order placement with form validation.

**Admin panel** — Django admin for managing products, inventory, and orders.

**Image management** — product photos uploaded and served via Django with Pillow for processing.

**Collections** — curated product groupings with badges and featured sections.

**Wishlist** — save items for later.

## Tech stack

| Layer | What | Why I chose it |
|-------|------|----------------|
| Backend | Django 5 | Batteries-included — ORM, admin, auth, sessions |
| Language | Python 3 | Clean, readable, great for data modeling |
| Frontend | Django Templates | Server-rendered HTML, no SPA overhead |
| Styling | Tailwind CSS | Fast and consistent UI without writing CSS from scratch |
| Images | Pillow | Resize and optimize product photos on upload |
| Database | SQLite | Simple file-based DB, perfect for a portfolio project |

## Architecture

```
   Browser → Django (views.py)
                │
          Django ORM → SQLite
                │
          Templates rendered server-side
          Tailwind CSS compiled to static/css
```

## Project structure

```
fashion_heaven/
├── pages/                # Django app (products, cart, checkout, wishlist)
│   ├── models.py         # Product, Order, CartItem, Categories, Collections
│   ├── views.py          # catalog, product detail, cart, checkout
│   ├── admin.py          # custom admin with stock filter
│   ├── urls.py
│   ├── tests.py
│   ├── templates/
│   │   └── pages/
│   │       ├── home.html
│   │       ├── catalog.html
│   │       ├── product_details.html
│   │       ├── bag.html
│   │       └── wishlist.html
│   └── migrations/
├── original_name/        # Django project config
├── static/
│   ├── css/style.css
│   └── js/main.js
├── manage.py
├── requirements.txt
└── tailwind.config.js
```

## Getting started

```bash
# Clone and set up virtualenv
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Start the server
python manage.py runserver
```

Then open `http://127.0.0.1:8000`.

**Admin panel:** `http://127.0.0.1:8000/admin` — create a superuser first:
```bash
python manage.py createsuperuser
```

## What's next

- [ ] User accounts with order history
- [ ] Stripe payment integration
- [ ] Search and filter by size, color, price range
- [ ] PostgreSQL for production
- [ ] Docker + deployment to Railway or Render

## License

[MIT](https://opensource.org/licenses/MIT)
