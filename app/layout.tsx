import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GreenSanook - ลดขยะอาหารในโรงเรียน",
  description: "แพลตฟอร์มลดปัญหา Food Waste ในโรงเรียน ด้วยระบบสะสมแต้มและเกมบันไดงู",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className="bg-green-50 min-h-screen">
        {children}
      </body>
    </html>
  );
}
