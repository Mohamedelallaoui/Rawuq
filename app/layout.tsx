import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import "./home.css";
import { ThemeProvider } from "./components/ThemeContext";
import { ToastProvider } from "./components/ToastContext";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "راووق — تقنية وعلوم وثقافة بالعربية",
  description: "منصة أخبار التقنية والعلوم والثقافة بالعربية بأسلوب تحريري أنيق مع روابط للتعمق.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body>
        <ThemeProvider>
          <ToastProvider>
            {children}
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}