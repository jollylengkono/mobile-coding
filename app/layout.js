import './globals.css';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const metadata = {
  title: 'ORACLE // 8-BIT',
  description:
    'A pixel-art tribute to Oracle Corporation — database, cloud, and enterprise software, rendered in glorious 8-bit.',
  icons: {
    icon: `${basePath}/favicon.svg`,
  },
};

export const viewport = {
  themeColor: '#0a0a12',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
