import "./globals.css";

export const metadata = {
  title: "Vighnaharta AI Office",
  description: "Vighnaharta Associates - Central AI Office"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
