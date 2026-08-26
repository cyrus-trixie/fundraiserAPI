import "./globals.css";

export const metadata = {
  title: "Fundraiser Frontend",
  description: "Frontend scaffold for a fundraising app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
