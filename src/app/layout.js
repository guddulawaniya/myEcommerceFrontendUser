import { Geist, Geist_Mono } from "next/font/google";
//import localFont from "next/font/local";
import '../assets/styles/globals.css';
import { UserProvider } from "@/contexts/UserContext";

import Footer from "./components/layout/Footer/page";
import Navbar from "./components/layout/nav/page";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

{/* const handelGothicRegular = localFont({
  src: '/fonts/HandelGothic-Regular.ttf',
  variable: '--font-handel-gothic-regular',
});

const handelGothicBT = localFont({
  src: '/fonts/HandelGothic-BT.ttf',
  variable: '--font-handel-gothic-bt',
});

${handelGothicRegular.variable} ${handelGothicBT.variable} // to be included in className

*/}

export const metadata = {
  title: "Mrigks",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable}  antialiased`}> 
        <UserProvider>
          <Navbar/>
      <main className="pt-30">
        {children}
        </main>
         <Footer />
         </UserProvider>
      </body>
    </html>
  );
}
