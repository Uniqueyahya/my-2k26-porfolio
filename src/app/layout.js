import './globals.css';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/context/ThemeContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFAB from '@/components/WhatsAppFAB';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata = {
  title: 'Unique Yahya — Web & Mobile App Developer | Building Revenue-Driven Products',
  description:
    'I help startups, businesses, and founders launch scalable web and mobile products that generate users, leads, and sales.',
  keywords: 'web developer, mobile app developer, react, node.js, freelance developer, Nigeria',
  openGraph: {
    title: 'Unique Yahya — Web & Mobile App Developer',
    description: 'I build web & mobile apps that turn ideas into revenue.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" className={inter.variable} suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppFAB />
        </ThemeProvider>
      </body>
    </html>
  );
}
