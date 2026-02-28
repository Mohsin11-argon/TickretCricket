import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { AuthProvider } from '../context/AuthContext';

const font = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
});

export const metadata = {
  title: 'TicketCricket',
  description: 'Turn your event tickets into instant cash',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${font.variable} font-sans`} suppressHydrationWarning>
        <AuthProvider>
          <div className="flex flex-col min-h-screen bg-slate-900 text-slate-50">
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
