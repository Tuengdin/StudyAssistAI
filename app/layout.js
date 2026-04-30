import "./globals.css";

export const metadata = {
  title: "StudyAssist AI",
  description: "AI tutor that explains homework step by step."
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
