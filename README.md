# Bookstore

A full-stack bookstore built with Java 17, Spring Boot 3.5, React, Vite, and MySQL 8.

- **Storefront** — browse and search books, manage a wishlist and cart, and place orders.
- **Admin dashboard** — manage the catalog, users, and order status, and view sales and order charts.
- **Authentication** — Spring Security with JWT and role-based access. Google sign-in and email OTP require provider configuration.
- **Payments** — Razorpay integration. Use test-mode credentials for local development.

## Run locally with Docker Compose

Install Docker with the Compose plugin. Clone the repository, then copy the environment templates.

```bash
git clone https://github.com/amogh8021/Bookstore.git
cd Bookstore
cp .env.example .env
cp Backend/BookStore-ba/BookStore/.env.example Backend/BookStore-ba/BookStore/.env
```

Set a local MySQL root password in the root `.env`. Set the same value as `DB_PASSWORD` in the backend `.env` when using the template's default local root account. To use a dedicated MySQL account, provision it with permissions for the `Bookstore` database and set `DB_USERNAME` and `DB_PASSWORD` accordingly.

Generate a JWT signing secret with `openssl rand -base64 32` and set `JWT_SECRET`. Fill in the mail and Razorpay settings for those flows. An existing MySQL volume retains its original password. Use the current database password or change it in MySQL before updating both environment files.

```bash
docker compose config --quiet
docker compose up --build
```

Open the storefront at [localhost:5173](http://localhost:5173). The backend is available at [localhost:8080](http://localhost:8080), and MySQL is mapped to host port 3307. Inside Compose, the backend connects to `mysqldb:3306`.

For a build outside Docker, use Java 17 for the backend and Node.js 22 for the frontend. Configure the backend to point at your local MySQL server and run `./mvnw spring-boot:run` from `Backend/BookStore-ba/BookStore`. In `BookStore-fr`, run `npm install` and `npm run dev`.

## Project layout

| Path | Purpose |
| --- | --- |
| `Backend/BookStore-ba/BookStore` | Spring Boot REST API, authorization, persistence, and storefront workflows |
| `BookStore-fr` | React storefront and admin dashboard |
| `docker-compose.yml` | Local MySQL, API, and frontend services |
