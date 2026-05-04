"use client";
import { useEffect, useState } from "react";
import { Menu, Search, ShoppingCart, ChevronDown, CircleUserRound, X, LogOut } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/app/context/CartContext";
import { authStateEventName, clearAuthSession, isAuthenticated } from "@/app/lib/authStorage";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const { items } = useCart();
  const cartCount = items.reduce((sum, item) => sum + item.qty, 0);

  useEffect(() => {
    const syncAuthState = async () => {
      const status = await isAuthenticated();
      setLoggedIn(status);
    };

    syncAuthState();
    window.addEventListener("storage", syncAuthState);
    window.addEventListener(authStateEventName, syncAuthState);

    return () => {
      window.removeEventListener("storage", syncAuthState);
      window.removeEventListener(authStateEventName, syncAuthState);
    };
  }, []);

  const handleLogout = async () => {
    await clearAuthSession();
    setMobileOpen(false);
    router.replace("/auth/login");
  };

  return (
    <div>
      <nav className="flex items-center justify-between p-4 bg-white border-border">
        {/* LEFT SECTION */}
        <div className="flex items-center gap-3">
          <button className="lg:hidden" onClick={() => setMobileOpen(true)}>
            <Menu className="w-6 h-6 text-black" />
          </button>
          <Link href="/">
            <img
              src="/images/SHOP.CO.png"
              alt="SHOP.CO"
              className="w-[6rem] md:w-[8rem] ml-2 md:ml-0"
            />
          </Link>
        </div>

        {/* DESKTOP NAV LINKS */}
        <div className="hidden lg:flex items-center gap-4 ml-6">
          <button className="flex items-center text-black">
            Shop <ChevronDown className="w-4 h-4" />
          </button>
          <Link href="/category?type=sale" className="text-black">On Sale</Link>
          <Link href="/new-arrivals" className="text-black">New Arrivals</Link>
          <Link href="/top-selling" className="text-black">Brands</Link>
        </div>

        {/* SEARCH BAR (desktop only) */}
        <div className="hidden lg:flex flex-1 max-w-[400px] bg-[#f0f0f0] rounded-full ml-4 items-center px-4 py-2 gap-3">
          <Search className="w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search for products..."
            className="bg-transparent outline-none w-full text-sm"
          />
        </div>

        {/* RIGHT ICONS */}
        <div className="flex items-center gap-4 ml-4">
          <Search className="w-5 h-5 text-black lg:hidden" />

          {/* Cart with badge */}
          <Link href="/cart" className="relative">
            <ShoppingCart className="w-5 h-5 text-black" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {loggedIn ? (
            <button
              aria-label="Log out"
              onClick={handleLogout}
              className="cursor-pointer"
            >
              <LogOut className="w-5 h-5 text-black" />
            </button>
          ) : (
            <Link href="/auth/login" aria-label="Go to login">
              <CircleUserRound className="w-5 h-5 text-black" />
            </Link>
          )}
        </div>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-black/40">
          <div className="w-[75%] max-w-sm h-full bg-white p-5 shadow-lg">
            <div className="flex justify-between items-center mb-6">
              <span className="font-semibold text-lg">Menu</span>
              <button onClick={() => setMobileOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <button className="flex items-center justify-between text-black">
                Shop <ChevronDown className="w-4 h-4" />
              </button>
              <Link href="/" onClick={() => setMobileOpen(false)}>On Sale</Link>
              <Link href="/" onClick={() => setMobileOpen(false)}>New Arrivals</Link>
              <Link href="/" onClick={() => setMobileOpen(false)}>Brands</Link>
              {loggedIn ? (
                <button
                  onClick={handleLogout}
                  className="text-left text-black"
                >
                  Log out
                </button>
              ) : (
                <Link href="/auth/login" onClick={() => setMobileOpen(false)}>
                  Log in
                </Link>
              )}
            </div>

            <div className="mt-6 flex items-center bg-[#f0f0f0] rounded-full px-4 py-2 gap-3">
              <Search className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent outline-none w-full text-sm"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}