# 4low KE Hub

## Project Description

The 4low KE Hub is a web application designed for a popular motor vehicle PPI (Pre-Purchase Inspection) company. It serves as a central hub for the company's online presence, offering features such as PPI booking, merchandise sales, media showcases, and brand information. The application is built with a focus on user experience and integrates AI capabilities for enhanced features.


## Features

Based on the `docs/blueprint.md` file, the core features of the 4low KE Hub include:

- **Branded Homepage:** A landing page featuring 4low KE branding and clear calls to action for booking, merchandise, and media.
- **PPI Booking:** A form for scheduling Pre-Purchase Inspections, collecting vehicle details, location, preferred date/time, and contact information.
- **Payment Gateway Integration:** Support for M-Pesa STK push and card payments (Stripe/Flutterwave) for both PPI bookings and merchandise purchases.
- **Merch Shop:** An online store showcasing 4low KE merchandise with individual product pages and a checkout process.
- **Media Showcase:** A dedicated section embedding content from YouTube, TikTok, and Instagram to highlight off-roading trips and activities.
- **Brand Story:** An "About Us" page detailing the history, mission, and values of 4low KE.
- **Related Product Suggestions:** An AI-powered feature using Genkit to suggest relevant merchandise based on the product being viewed.

## Style Guidelines

The application follows a specific style guide to maintain brand consistency:

- **Primary Color:** Vibrant orange (`#FF8C00`)
- **Background Color:** Light gray (`#E0E0E0`)
- **Accent Color:** Dark green (`#38761D`)
- **Body Font:** 'PT Sans' (sans-serif)
- **Headline Font:** 'Space Grotesk' (sans-serif)
- **Icons:** Clean, outlined icons related to off-roading and automotive themes.
- **Responsiveness:** Mobile-first responsive design for optimal viewing on all devices.

## Technologies

- Next.js
- Genkit (for AI features)
- Tailwind CSS (for styling)
- TypeScript
- React
- shadcn/ui (for UI components)

## Getting Started

To set up and run the 4low KE Hub locally, follow these steps:

1. **Clone the repository:**

1. Clone the repository.
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

This project is configured for deployment with Firebase App Hosting. The `apphosting.yaml` file in the root directory defines the deployment configuration. To deploy, use the Firebase CLI: `firebase deploy --only hosting`