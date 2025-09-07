# Bank of Montreal (BMO) - Online Banking Demo

A professional Canadian banking website built with Next.js, TypeScript, and Tailwind CSS. This demo application simulates a secure online banking experience with authentication, account management, and transaction features.

## 🏦 Features

- **Secure Authentication**: Login system with demo credentials
- **Account Dashboard**: View account balance, recent transactions, and account information
- **Deposit Functionality**: Make deposits with real-time balance updates
- **Profile Management**: View personal information, contact details, and card information
- **Professional Design**: Authentic Canadian bank UI with official BMO branding
- **Fully Responsive**: Optimized for all devices - mobile, tablet, and desktop
- **Enhanced Security**: Masked sensitive information with professional security notices
- **Accessibility**: WCAG compliant with proper focus states and touch targets

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd canadian-bank
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🔐 Login Credentials

To access the banking system, use the following credentials:

- **Username**: `m.benmiled.157`
- **Password**: `Power2001#!@`

## 👤 Account Information

The banking account includes:

- **Account Holder**: Med Amine Ben Miled
- **Initial Balance**: $800.00 CAD
- **Account Type**: Bank of Montreal (BMO) Checking Account
- **Features**: Deposit functionality, transaction history, profile management

## 🛠️ Technology Stack

- **Framework**: Next.js 15.5.2 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom BMO theme
- **State Management**: React Context API
- **Data Storage**: JSON-based (no database required)
- **Authentication**: Client-side authentication with localStorage

## 📱 Pages & Features

### 🏠 Home Page
- Automatic redirection based on authentication status
- Loading state with BMO branding

### 🔑 Login Page
- Professional login form with BMO styling
- Demo credentials display
- Error handling and validation
- Security notice

### 📊 Dashboard
- Account balance display with Canadian dollar formatting
- Quick action buttons (Deposit, Transfer, Pay Bills)
- Account information summary
- Recent transactions table
- Responsive grid layout

### 👤 Profile Page
- Personal information display
- Contact details
- Account information
- Payment card details (masked for security)
- Security information notice

### 💰 Deposit Feature
- Modal-based deposit interface
- Real-time balance updates
- Transaction history tracking
- Canadian dollar formatting

## 🎨 Design Features

- **BMO Branding**: Official blue color scheme and professional styling
- **Custom Components**: Reusable BMO-styled buttons, cards, and inputs
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Security UI**: Masked sensitive information and security notices

## 🔒 Security Features

- **Data Masking**: SIN numbers, card numbers, and CVV are masked
- **Client-side Authentication**: Secure login with credential validation
- **Session Management**: localStorage-based session handling
- **Input Validation**: Form validation and error handling

## 📁 Project Structure

```
app/
├── contexts/
│   └── AuthContext.tsx      # Authentication context and user management
├── dashboard/
│   └── page.tsx            # Main dashboard page
├── login/
│   └── page.tsx            # Login page
├── profile/
│   └── page.tsx            # User profile page
├── globals.css             # Global styles and BMO theme
├── layout.tsx              # Root layout with AuthProvider
└── page.tsx                # Home page with routing logic

public/
└── data/
    └── users.json          # Demo user data
```

## 🚀 Deployment

This application can be deployed on any platform that supports Next.js:

- **Vercel** (recommended): `vercel deploy`
- **Netlify**: Connect your repository and deploy
- **Railway**: `railway deploy`
- **Docker**: Build and deploy with Docker

## 📝 License

This is a demo application for educational purposes. Not affiliated with the actual Bank of Montreal.

## 🤝 Contributing

This is a demo project, but feel free to fork and modify for your own learning purposes.

---

**Note**: This is a demonstration application and should not be used for actual banking purposes. All data is simulated and stored locally.
