"use client";
import React, { useState } from "react";
import Link from "next/link";

interface PaymentBadgeProps {
  text: string;
}

interface SocialIconProps {
  path: string;
}

function PaymentBadge({ text }: PaymentBadgeProps) {
  return (
    <div className="bg-white rounded-md px-3 py-2 text-xs font-semibold text-black shadow-sm min-w-[50px] text-center">
      {text}
    </div>
  );
}

function SocialIcon({ path }: SocialIconProps) {
  return (
    <a
      href="#"
      className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-colors"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4"
      >
        <path d={path} />
      </svg>
    </a>
  );
}

export default function Footer() {
  const [email, setEmail] = useState<string>("");

  const companyLinks = [
    { label: "About", href: "/about" },
    { label: "Features", href: "/features" },
    { label: "Works", href: "/works" },
    { label: "Career", href: "/career" },
  ];

  const helpLinks = [
    { label: "Customer Support", href: "/support" },
    { label: "Delivery Details", href: "/delivery" },
    { label: "Terms and Conditions", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
  ];

  const faqLinks = [
    { label: "Account", href: "/account" },
    { label: "Manage Deliveries", href: "/manage-deliveries" },
    { label: "Orders", href: "/orders" },
    { label: "Payments", href: "/payments" },
  ];

  const resourcesLinks = [
    { label: "Free eBooks", href: "/free-ebooks" },
    { label: "Development Tutorial", href: "/development-tutorial" },
    { label: "How to - Blog", href: "/how-to-blog" },
    { label: "YouTube Playlist", href: "/youtube-playlist" },
  ];

  const socialIcons = [
    // Twitter
    { path: "M22 5.8c-.7.3-1.5.6-2.4.7.9-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1-1.5-1.6-4-1.7-5.6-.2-1 1-1.5 2.4-1.2 3.8C8.7 8.6 5.7 7 3.7 4.5c-1.1 1.9-.5 4.3 1.3 5.5-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.3 4.1-.6.2-1.3.2-1.9.1.5 1.7 2.1 2.9 3.9 2.9C6.9 18 5 18.6 3 18.4c1.9 1.2 4 1.8 6.2 1.8 7.4 0 11.5-6.2 11.5-11.5v-.5c.8-.6 1.5-1.3 2.1-2.1l-.8-.3z" },
    // Facebook
    { path: "M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7C18.3 21.1 22 17 22 12z" },
    // Instagram
    { path: "M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.9.9 1.4.2.4.4 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.9.7-1.4.9-.4.2-1 .4-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.9-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.9-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 5.6c-2.3 0-4.2 1.9-4.2 4.2s1.9 4.2 4.2 4.2 4.2-1.9 4.2-4.2-1.9-4.2-4.2-4.2zm0 6.9c-1.5 0-2.7-1.2-2.7-2.7S10.5 9.3 12 9.3s2.7 1.2 2.7 2.7-1.2 2.7-2.7 2.7zm5.4-7.1c0 .5-.4 1-1 1s-1-.4-1-1 .4-1 1-1 1 .5 1 1z" },
    // GitHub
    { path: "M12 2C6.5 2 2 6.5 2 12c0 4.4 2.9 8.2 6.8 9.5.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.5-1.3.1-2.7 0 0 .8-.3 2.8 1 .8-.2 1.7-.3 2.5-.3s1.7.1 2.5.3c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5C19.1 20.2 22 16.4 22 12c0-5.5-4.5-10-10-10z" },
  ];

  const paymentBadges = ["Visa", "Mastercard", "PayPal", "Apple Pay", "G Pay"];

  return (
    <footer className="flex flex-col pt-30 mt-16 relative">
      {/* Newsletter banner */}
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[75%] max-w-6xl bg-black text-white rounded-2xl px-8 md:px-16 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <h2 className="text-1xl md:text-2xl font-extrabold uppercase max-w-md leading-tight">
          Stay up to date about <br />our latest offers
        </h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            console.log("Subscribed:", email);
          }}
          className="flex flex-col gap-3 w-full md:w-auto md:min-w-[350px]"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="rounded-full bg-white px-5 py-3 text-black text-sm outline-none"
            required
          />
          <button
            type="submit"
            className="rounded-full bg-white text-black font-semibold py-3 text-sm hover:bg-gray-200 transition-colors"
          >
            Subscribe to Newsletter
          </button>
        </form>
      </div>

      <div className="flex flex-col md:flex-row justify-around gap-10 px-6 md:px-10 pt-24 mb-30">
        <div className="max-w-xs">
          <img src="/images/SHOP.CO.png" alt="SHOPCO" className="h-6" />
          <p className="text-muted-foreground text-sm mt-4">
            We have clothes that suits your style <br />
            and which you're proud to wear. From <br />
            men to women.
          </p>

          {/* Social icons */}
          <div className="flex gap-3 mt-5">
            {socialIcons.map((icon, i) => (
              <SocialIcon key={i} path={icon.path} />
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold uppercase mb-4 text-black tracking-widest">
              COMPANY
            </h4>
            <ul className="space-y-3">
              {companyLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-xs md:text-sm text-black hover:text-gray-500">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-xs font-semibold uppercase mb-4 text-black tracking-widest">
              HELP
            </h4>
            <ul className="space-y-3">
              {helpLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-xs md:text-sm text-black hover:text-gray-500">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* FAQ */}
          <div>
            <h4 className="text-xs font-semibold uppercase mb-4 text-black tracking-widest">
              FAQ
            </h4>
            <ul className="space-y-3">
              {faqLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-xs md:text-sm text-black hover:text-gray-500">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs font-semibold uppercase mb-4 text-black tracking-widest">
              RESOURCES
            </h4>
            <ul className="space-y-3">
              {resourcesLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-xs md:text-sm text-black hover:text-gray-500">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="my-6 mx-6 md:mx-10" />

      {/* Bottom bar */}
      <div className="py-5 flex flex-col md:flex-row justify-between items-center gap-4 px-6 md:px-10">
        <p className="text-sm text-gray-600">Shop.co © 2000-2023, All Rights Reserved</p>
        <div className="flex gap-2 flex-wrap justify-center">
          {paymentBadges.map((text) => (
            <PaymentBadge key={text} text={text} />
          ))}
        </div>
      </div>
    </footer>
  );
}
