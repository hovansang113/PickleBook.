# Terra Pickleball

Terra Pickleball is a web application for booking pickleball courts. Players can browse indoor and outdoor courts, check available time slots, and reserve a court with a deposit through VNPay. Staff can manage courts and bookings from an admin dashboard and calendar.

## Features

- **Court reservations** let players check availability by date, book a time slot, and view or cancel eligible reservations from their booking history.
- **VNPay sandbox checkout** collects a 30% deposit. The app holds the slot for 15 minutes and automatically cancels expired unpaid bookings.
- **Loyalty rewards** give players points for bookings marked complete by staff. Players can redeem points for rewards and view their redemption history.
- **Administration** includes court management, a booking calendar, and a dashboard with revenue and booking metrics. Staff can mark bookings as complete or as a no-show and mark reward redemption codes as used.
- **Role-based access** uses JWTs to authorize customer and administrator actions.

## Project structure

| Directory | Stack and responsibilities |
| --- | --- |
| [`backend/`](./backend/) | Java 25, Spring Boot, Spring Security, Spring Data JPA, MySQL 8.4, and the VNPay integration |
| [`frontend/`](./frontend/) | React 19, Vite, Tailwind CSS v4, React Router, Zustand, Axios, and Recharts |
| [`compose.yaml`](./compose.yaml) | Docker Compose configuration for MySQL, the API, and the frontend served by Nginx |

## Run the full stack with Docker

Install Docker with the Compose plugin. In the repository root, set `JWT_SECRET` in a local `.env` file to a random value of at least 32 bytes. To try checkout, also set `VNPAY_TMN_CODE` and `VNPAY_HASH_SECRET` to the matching values from your VNPay sandbox account. If the file already exists, update those variables in place.

```sh
docker compose up --build -d
```

Open [http://localhost](http://localhost). Nginx serves the frontend and forwards `/api` requests to Spring Boot. The VNPay return URL for this setup defaults to `http://localhost/payment/result`.

## Run with local development servers

Install JDK 25, Node.js 22.12 or newer in the 22.x series, npm, and Docker with the Compose plugin.

1. From the repository root, start MySQL and the Spring Boot API:

   ```sh
   cd backend
   docker compose up -d --wait mysql
   ./gradlew bootRun
   ```

   In Windows PowerShell, run `.\gradlew.bat bootRun` for the last command. MySQL is available on port `3307`, and the API runs at `http://localhost:5050`.

2. In a second terminal, from the repository root, start Vite:

   ```sh
   cd frontend
   npm ci
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173). The committed [frontend development environment](./frontend/.env.development) sets `VITE_API_URL` to `http://localhost:5050`.

On a fresh database, the backend seeds six sample courts and a local development administrator account. Use `admin@gmail.com` with password `admin@123` to sign in and open `/admin`.

## Configuration

| Setting | Purpose |
| --- | --- |
| `JWT_SECRET` | Signing secret for authentication tokens. |
| `VNPAY_TMN_CODE` and `VNPAY_HASH_SECRET` | Matching credentials for the VNPay sandbox terminal. |
| `VNPAY_URL` | Payment gateway URL. It defaults to the VNPay sandbox. |
| `VNPAY_RETURN_URL` | Frontend payment result URL. The development default is `http://localhost:5173/payment/result`. The frontend sends the signed result to the API for verification. |
| `VITE_API_URL` | API origin for a separately served frontend. Update the backend CORS allowlist in [`SecurityConfiguration.java`](./backend/src/main/java/com/pickleball/sang/config/SecurityConfiguration.java) if you change the frontend origin. |

For Docker Compose, set backend variables in the root `.env` file. For `bootRun`, export them in the terminal before starting Spring Boot. The backend defaults are defined in [`application.properties`](./backend/src/main/resources/application.properties).

See [FEATURE.md](./FEATURE.md) for additional feature and API notes in Vietnamese.
