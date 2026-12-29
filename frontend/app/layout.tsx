import "./globals.css";

export const metadata = { title: "Snapfeed" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0d1015] text-neutral-100 antialiased">{children}</body>
    </html>
  );
}