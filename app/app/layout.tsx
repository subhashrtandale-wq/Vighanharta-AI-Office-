import "./globals.css";

export const metadata = {
  title: "Vighnaharta AI Office",
  description: "Central Construction Management Dashboard"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
