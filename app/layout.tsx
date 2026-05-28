import "@/styles/globals.css";

export const metadata = {
  title: "The Moment Makers",
  description:
    "Thoughtful onboarding experiences for modern teams.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}