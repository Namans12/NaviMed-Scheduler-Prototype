import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Toaster } from 'react-hot-toast'
import { Providers } from './Providers'
import './globals.css'

const geistSans = GeistSans
const geistMono = GeistMono

export const metadata = {
  title: 'NaviMed - Smart Healthcare Scheduling',
  description: 'AI-powered healthcare appointment scheduling system',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              className: 'toast',
              duration: 3000,
              style: {
                background: 'hsl(var(--background))',
                color: 'hsl(var(--foreground))',
                border: '1px solid hsl(var(--border))',
                fontSize: '14px',
                maxWidth: '420px',
                padding: '12px 16px',
              },
              success: {
                className: 'toast toast-success',
                duration: 2000,
                style: {
                  background: 'hsl(var(--success) / 0.1)',
                  border: '1px solid hsl(var(--success) / 0.2)',
                  color: 'hsl(var(--success))',
                },
                iconTheme: {
                  primary: 'hsl(var(--success))',
                  secondary: 'hsl(var(--success-foreground))',
                },
              },
              error: {
                className: 'toast toast-error',
                duration: 4000,
                style: {
                  background: 'hsl(var(--destructive) / 0.1)',
                  border: '1px solid hsl(var(--destructive) / 0.2)',
                  color: 'hsl(var(--destructive))',
                },
                iconTheme: {
                  primary: 'hsl(var(--destructive))',
                  secondary: 'hsl(var(--destructive-foreground))',
                },
              },
              loading: {
                className: 'toast toast-loading',
                style: {
                  background: 'hsl(var(--muted))',
                  color: 'hsl(var(--muted-foreground))',
                },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
