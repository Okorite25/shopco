import Image from "next/image";
import Link from "next/link";

const stats = [
  { number: "200+", label: "International Brands" },
  { number: "2,000+", label: "High-Quality Products" },
  { number: "30,000+", label: "Happy Customers" },
];

export default function HeroBanner() {
  return (
    <section className="bg-secondary">
      <div className="flex flex-col md:flex-row w-full bg-[#f2f0f1]">

        {/* LEFT CONTENT */}
        <div className="md:w-[50%] w-full min-h-full md:h-[400px] bg-[#f2f0f1] pt-10 md:pt-16 px-5 md:pr-[40px] md:pl-[70px]">
          
          <h1 className="text-[24px] md:text-[36px] font-black leading-tight text-center md:text-left">
            FIND CLOTHES <br /> THAT MATCHES <br /> YOUR STYLE
          </h1>

          <p className="text-[13px] md:text-[14px] pt-[10px] text-center md:text-left">
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of style.
          </p>

          <Link href="/category">
              <button className="bg-black w-full lg:w-[200px] text-white text-[12px] px-[40px] py-[10px] mt-[16px] rounded-full">
                Shop Now
              </button>
          </Link>

          {/* STATS */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 md:gap-8 mt-[30px]">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center md:items-start gap-1">
                <span className="text-[18px] md:text-[26px] font-bold leading-[1]">
                  {stat.number}
                </span>
                <span className="text-[11px] md:text-[12px] text-muted-foreground text-center md:text-left">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="md:w-[50%] w-full h-[300px] md:h-[400px] relative mt-6 md:mt-0">
          <img
            src="/images/HeroBannerPhoto.png"
            alt="Hero"
            className="h-full w-full object-cover"
          />

          {/* BIG STAR */}
          <div className="absolute right-[20px] md:right-[40px] top-[20px] md:top-[50px]">
            <img
              src="/images/bigstar.png"
              alt=""
              className="h-[50px] w-[50px] md:h-[70px] md:w-[70px]"
            />
          </div>

          {/* SMALL STAR */}
          <div className="absolute left-[20px] md:left-[40px] top-[180px] md:top-[14rem]">
            <img
              src="/images/smallstar.png"
              alt=""
              className="h-[20px] w-[20px] md:h-[30px] md:w-[30px]"
            />
          </div>
        </div>
      </div>

      {/* <div className="bg-black mt-12 py-6">
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10"> */}

    {/* BrandNames
        <img src="/images/versacelogo.png" alt="" className="h-6 md:h-8 object-contain" />
        <img src="/images/zaralogo.png" alt="" className="h-6 md:h-8 object-contain" />
        <img src="/images/guccilogo.png" alt="" className="h-6 md:h-8 object-contain" />
        <img src="/images/pradalogo.png" alt="" className="h-6 md:h-8 object-contain" />
        <img src="/images/calvinkleinlogo.png" alt="" className="h-6 md:h-8 object-contain" /> */}
{/* 
      </div>
      
</div> */}
    </section>
  );
}