import React from "react";
import Footer from "./Footer";
import HeroSection from "./HeroSection";
import WhyVibeStrings from "./WhyVibeStrings";
import DownloadApp from "./DownloadApp";
import { useLocation } from "react-router-dom";

interface LayoutProps {
  children: React.ReactNode;
}

function Layout({ children }: LayoutProps) {
  const location = useLocation();

  
  const isHomepage = location.pathname === '/';

  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection></HeroSection>
      <main className="flex-grow">{children}</main>
      {isHomepage && (
        <>
          <WhyVibeStrings></WhyVibeStrings>
          <DownloadApp></DownloadApp>
        </>
      )}
      <Footer></Footer>
    </div>
  );
}

export default Layout;

