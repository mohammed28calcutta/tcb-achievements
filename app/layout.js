import { Orbitron, Rajdhani, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import './achievements.css';

const display = Orbitron({ subsets: ['latin'], weight: ['500', '700', '900'], variable: '--font-display' });
const body = Rajdhani({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-mono' });

export const metadata = {
  title: 'The Codebreakers Club — Breaking Codes, Creating Minds',
  description: 'Official website of The Codebreakers Club: events, timeline, leaderboard and the team.',
};

export const viewport = {
  themeColor: '#05060a',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
