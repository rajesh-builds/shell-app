export default function RootLayout({ children }: any) {
  return (
    <html>
      <body>
        <header>Shell App (Next.js)</header>
        {children}
      </body>
    </html>
  );
}
