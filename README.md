# EcoCycle - Waste Management & Sustainable Living Platform

[aureliabutton]

EcoCycle is a comprehensive, visually stunning web application designed to inspire sustainable living through waste management education, recycling creativity, and community engagement. Built on the Aurelia serverless platform (Cloudflare Workers & Durable Objects), it features a soft, nature-inspired 'cute & calm' aesthetic.

The platform serves two distinct user groups: public users (who track waste, find recycling ideas, and engage in forums) and administrators (who manage the CMS). It is architected with a 'Desktop-First' UX philosophy while maintaining flawless mobile responsiveness.

## 🌟 Key Features

- **Inspiration Hub:** A masonry-style gallery of DIY recycling projects with difficulty badges and filtering.
- **Smart Scanner:** A WebRTC-enabled feature to identify waste types and suggest disposal methods.
- **Eco-Dashboard:** A personal analytics suite using Recharts to track waste reduction, sustainability scores, and bin schedules.
- **Community Forum:** A threaded discussion board for eco-tips and upcycling advice.
- **Dynamic CMS:** A robust admin panel allowing real-time customization of the site's branding, color palette, hero media, and content sections without code changes.

## 🛠️ Technology Stack

- **Frontend:** React 18, TypeScript, Vite
- **UI Framework:** Tailwind CSS, ShadCN UI, Framer Motion
- **State Management:** Zustand
- **Backend:** Cloudflare Workers (Hono)
- **Storage:** Cloudflare Durable Objects (KV-like storage pattern)
- **Charts:** Recharts
- **Forms:** React Hook Form + Zod

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (v1.0.0 or higher)
- [Wrangler](https://developers.cloudflare.com/workers/wrangler/install-and-update/) (for Cloudflare deployment)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/ecocycle-platform.git
   cd ecocycle-platform
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Run the development server:
   ```bash
   bun run dev
   ```

The application will be available at `http://localhost:3000`.

## 📖 Development

### Project Structure

- `src/`: Frontend React application
  - `components/`: Reusable UI components (ShadCN)
  - `pages/`: Application views
  - `hooks/`: Custom React hooks
  - `lib/`: Utilities and API clients
- `worker/`: Cloudflare Worker backend
  - `index.ts`: Worker entry point
  - `user-routes.ts`: API route definitions
  - `entities.ts`: Durable Object entity definitions
- `shared/`: Shared types between frontend and backend

### Backend Development

The backend runs on Cloudflare Workers using Hono. API routes are defined in `worker/user-routes.ts`. Data persistence is handled via Durable Objects defined in `worker/entities.ts`.

**Note:** You cannot modify `wrangler.jsonc` or `worker/core-utils.ts` as they contain core infrastructure configurations.

## 📦 Deployment

This project is designed to be deployed to Cloudflare Workers.

[aureliabutton]

### Manual Deployment

1. Authenticate with Cloudflare:
   ```bash
   npx wrangler login
   ```

2. Deploy the application:
   ```bash
   bun run deploy
   ```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.