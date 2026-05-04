"use client"
import HeroBanner from "../components/home/HeroBanner";
import BrandStrip from "../components/home/BrandStrip";
import NewArrivals from "../components/home/NewArrivals";
import TopSelling from "../components/home/TopSelling";
import BrowseByStyle from "../components/home/BrowseByStyle";
import HappyCustomers from "../components/home/HappyCustomers";

export default function Home() {

  return (
    <div className="bg-white">
       <HeroBanner />
      <BrandStrip />
      <NewArrivals />
       <TopSelling />
      <BrowseByStyle />
      <HappyCustomers />
    </div>
  );
}