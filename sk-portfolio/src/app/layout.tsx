import './globals.css';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'SK SHAHIN REZA | Esports & Startup Operations Leader',
  description: 'Portfolio of SK Shahin Reza - Chief Operating Officer, Esports Specialist, and Business Operations Strategist.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-cyber-bg text-slate-200 antialiased relative selection:bg-cyber-cyan selection:text-black">
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}