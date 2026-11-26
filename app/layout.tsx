import type { Metadata } from "next";
// Import font baru
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";

// Setup variabel font
const fraunces = Fraunces({ 
  subsets: ["latin"], 
  weight: ["400", "600", "700"], // Menambahkan weight agar lebih fleksibel
  variable: "--font-heading",
  display: 'swap',
});

const dmSans = DM_Sans({ 
  subsets: ["latin"], 
  variable: "--font-body",
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "Kopi Senja - Nikmati Senja dalam Secangkir Kopi",
  description: "Kedai kopi spesialti dengan biji lokal pilihan. Nikmati suasana senja dan kopi berkualitas di Kopi Senja.",
  keywords: ["kedai kopi", "kopi senja", "kopi lokal", "coffee shop jakarta"],
  openGraph: {
    title: "Kopi Senja - Nikmati Senja dalam Secangkir Kopi",
    description: "Kedai kopi spesialti dengan biji lokal pilihan. Nikmati suasana senja dan kopi berkualitas.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      {/* Masukkan variabel font ke dalam body */}
      <body className={`${fraunces.variable} ${dmSans.variable}`}>
        {children}
      </body>
    </html>
  );
}