# FreelanceChat

FreelanceChat is a decentralized freelance platform that facilitates communication, payments, and ratings between freelancers and clients. This project is built using React with Vite and styled with Tailwind CSS.

## Features

- **Real-time Chat**: Messaging system between freelancers and clients
- **Dashboard**: Overview of earnings, jobs, and statistics
- **Payment Management**: Track payments, send/receive money
- **Profile Management**: Edit profile, skills, and preferences
- **Rating System**: View and manage ratings and reviews
- **Responsive Design**: Works on desktop and mobile devices
- **Web3 Integration**: Blockchain support for payments and smart contracts

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Web3**: Ethers.js
- **HTTP Client**: Axios

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd freelance-chat
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment variables (optional):
   Create a `.env` file in the root directory:
   ```
   VITE_API_URL=http://localhost:3001/api
   VITE_CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000
   ```

### Running the Application

To start the development server, run:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── chat/           # Chat-related components
│   ├── layout/         # Layout components (Header, Sidebar, Footer)
│   └── shared/         # Shared components (Button, Input)
├── pages/              # Page components
├── services/           # API and Web3 services
├── store/              # Zustand state management
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
├── App.tsx             # Main application component
└── main.tsx            # Application entry point
```

## Features Overview

### Dashboard
- Overview of earnings, active jobs, and statistics
- Recent activity feed
- Quick actions for common tasks

### Chat System
- Real-time messaging between users
- Message history and search
- Online/offline status indicators
- File attachment support (UI ready)

### Payment Management
- Track incoming and outgoing payments
- Payment history and filtering
- Send new payments
- Payment status tracking

### Profile Management
- Edit personal information
- Manage skills and hourly rates
- View statistics and achievements
- Profile picture support

### Rating System
- View received and given ratings
- Rating distribution charts
- Filter and search reviews
- Reply to reviews

## Demo Mode

The application includes a demo mode with mock data to showcase all features:

1. Click "Sign In (Demo)" on the login page
2. Explore all features with sample data
3. All interactions are simulated for demonstration purposes

## Web3 Integration

The application includes Web3 integration for:
- Smart contract interactions
- Blockchain-based payments
- Decentralized job management
- Rating system on blockchain

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue on GitHub.