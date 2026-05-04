import { Mail } from "lucide-react";

export default function Newsletter() {
  return (
    <div className="bg-primary rounded-[20px] px-6 md:px-16 py-9 md:py-11 flex flex-col md:flex-row items-center justify-between gap-6 font-satoshi">
      <h2 className="text-primary-foreground text-[32px] md:text-[40px] font-bold leading-tight max-w-md" style={{ fontFamily: "'Satoshi', sans-serif", fontWeight: 900 }}>
        STAY UPTO DATE ABOUT OUR LATEST OFFERS
      </h2>
      <div className="flex flex-col gap-3 w-full md:w-auto">
        <div className="flex items-center bg-white rounded-full px-4 py-3 gap-3 w-full md:w-[349px]">
          <Mail className="w-5 h-5 text-muted-foreground" />
          <input
            type="email"
            placeholder="Enter your email address"
            className="bg-transparent outline-none w-full text-sm text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <button className="bg-white text-primary rounded-full px-6 py-3 text-sm font-medium hover:bg-white/90 transition-colors w-full md:w-[349px]">
          Subscribe to Newsletter
        </button>
      </div>
    </div>
  );
}