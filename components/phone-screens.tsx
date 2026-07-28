import Image from "next/image";
import {
  Bell,
  Search,
  ChevronDown,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Home,
  MessageSquare,
  Calendar,
  Settings,
  Sparkles,
  Wrench,
  Zap,
  Droplets,
  Wind,
  Layers,
  ShieldCheck
} from "lucide-react";

export function VezyLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const isSm = size === "sm";
  const isLg = size === "lg";
  return (
    <div className="flex flex-col items-center select-none">
      <div className="flex items-center gap-1.5">
        {/* Vezy Roof Chevron Icon */}
        <div className={`relative ${isSm ? "size-6" : isLg ? "size-10" : "size-8"}`}>
          <svg viewBox="0 0 100 100" className="w-full h-full text-[#F15A24] fill-current">
            <path d="M50 5 L95 45 L80 45 L50 18 L20 45 L5 45 Z" />
            <path d="M30 42 L50 62 L70 42 L80 52 L50 82 L20 52 Z" />
            {/* Window pane accent */}
            <rect x="42" y="32" width="7" height="7" rx="1" fill="#FFFFFF" />
            <rect x="51" y="32" width="7" height="7" rx="1" fill="#FFFFFF" />
            <rect x="42" y="41" width="7" height="7" rx="1" fill="#FFFFFF" />
            <rect x="51" y="41" width="7" height="7" rx="1" fill="#FFFFFF" />
          </svg>
        </div>
        <span
          className={`font-extrabold tracking-tight text-[#F15A24] ${
            isSm ? "text-lg" : isLg ? "text-3xl" : "text-2xl"
          }`}
        >
          Vezy
        </span>
      </div>
      <span
        className={`font-semibold tracking-wider text-[#0066FF] ${
          isSm ? "text-[8px]" : isLg ? "text-[12px]" : "text-[10px]"
        }`}
      >
        Tap.Book.Relax.
      </span>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="flex justify-between items-center px-6 pt-3 pb-1 text-[11px] font-semibold text-slate-800 z-50">
      <span>9:41</span>
      <div className="flex items-center gap-1.5 text-[10px]">
        <span className="font-bold">●●●●</span>
        <span>📶</span>
        <span>🔋</span>
      </div>
    </div>
  );
}

// ── Screen 1: Onboarding Cleaning ──
export function ScreenSplash() {
  return (
    <div className="h-full w-full bg-[#EDF6FF] flex flex-col justify-between relative overflow-hidden select-none">
      <StatusBar />
      {/* Skip Button */}
      <div className="absolute top-8 right-4 z-40">
        <button className="bg-[#F15A24] text-white text-[11px] font-medium px-4 py-1.5 rounded-full shadow-sm">
          Skip
        </button>
      </div>

      {/* Hero Illustration */}
      <div className="flex-1 relative flex items-center justify-center pt-2">
        <div className="relative w-full h-[260px]">
          <Image
            src="/vezy_cleaner.png"
            alt="Vezy Cleaning Service"
            fill
            className="object-contain object-bottom"
            priority
          />
        </div>
      </div>

      {/* Bottom Content Card */}
      <div className="bg-white rounded-t-3xl p-5 shadow-2xl z-30 flex flex-col items-center text-center">
        <h3 className="text-base font-bold text-slate-900 leading-snug px-2">
          Effortless Home Maintenance at Your Fingertips!
        </h3>
        <p className="text-[11px] text-slate-500 mt-2 leading-relaxed px-1">
          Find top-rated professionals for servicing, cleaning, electrical work, plumbing and more all in one app.
        </p>

        {/* Pagination Indicator */}
        <div className="flex items-center gap-1.5 my-4">
          <div className="w-6 h-1.5 bg-[#F15A24] rounded-full" />
          <div className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
          <div className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
        </div>

        {/* Next Button */}
        <button className="w-full bg-[#F15A24] text-white font-semibold py-3 rounded-xl text-xs hover:bg-[#D9440F] transition-all shadow-md active:scale-95">
          Next
        </button>
      </div>
    </div>
  );
}

// ── Screen 2: Onboarding Technician ──
export function ScreenDevotion() {
  return (
    <div className="h-full w-full bg-[#EDF6FF] flex flex-col justify-between relative overflow-hidden select-none">
      <StatusBar />
      {/* Skip Button */}
      <div className="absolute top-8 right-4 z-40">
        <button className="bg-[#F15A24] text-white text-[11px] font-medium px-4 py-1.5 rounded-full shadow-sm">
          Skip
        </button>
      </div>

      {/* Hero Illustration */}
      <div className="flex-1 relative flex items-center justify-center pt-2">
        <div className="relative w-full h-[260px]">
          <Image
            src="/vezy_technician.png"
            alt="Vezy Professional Technician"
            fill
            className="object-contain object-bottom"
            priority
          />
        </div>
      </div>

      {/* Bottom Content Card */}
      <div className="bg-white rounded-t-3xl p-5 shadow-2xl z-30 flex flex-col items-center text-center">
        <h3 className="text-base font-bold text-slate-900 leading-snug px-2">
          Top-Quality Home Services at the Best Price!
        </h3>
        <p className="text-[11px] text-slate-500 mt-2 leading-relaxed px-1">
          Reliable, Affordable, and Professional – Get the Best Service Without Breaking the Bank!
        </p>

        {/* Pagination Indicator */}
        <div className="flex items-center gap-1.5 my-4">
          <div className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
          <div className="w-6 h-1.5 bg-[#F15A24] rounded-full" />
          <div className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
        </div>

        {/* Next Button */}
        <button className="w-full bg-[#F15A24] text-white font-semibold py-3 rounded-xl text-xs hover:bg-[#D9440F] transition-all shadow-md active:scale-95">
          Next
        </button>
      </div>
    </div>
  );
}

// ── Screen 3: Vezy Auth / Sign In ──
export function ScreenAsk() {
  return (
    <div className="h-full w-full bg-white flex flex-col justify-between px-5 pb-4 pt-1 relative overflow-hidden select-none">
      <StatusBar />

      <div className="flex-1 flex flex-col justify-center my-auto">
        {/* Vezy Logo */}
        <div className="mb-4">
          <VezyLogo size="md" />
        </div>

        <div className="text-center mb-4">
          <h2 className="text-xl font-bold text-[#F15A24]">Sign in</h2>
          <p className="text-[11px] text-slate-500 mt-0.5">Log in to your account</p>
        </div>

        {/* Form */}
        <div className="space-y-3">
          {/* Email field */}
          <div>
            <label className="block text-[10px] font-bold text-slate-700 mb-1">
              Email or phone number
            </label>
            <div className="relative flex items-center">
              <Mail className="absolute left-3 size-4 text-[#F15A24]" />
              <input
                type="text"
                readOnly
                value="enter your email or phone number"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-[10px] text-slate-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Password field */}
          <div>
            <label className="block text-[10px] font-bold text-slate-700 mb-1">
              Password
            </label>
            <div className="relative flex items-center">
              <Lock className="absolute left-3 size-4 text-[#F15A24]" />
              <input
                type="password"
                readOnly
                value="••••••••••••"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-8 py-2 text-[10px] text-slate-600 focus:outline-none"
              />
              <EyeOff className="absolute right-3 size-3.5 text-slate-400 cursor-pointer" />
            </div>
          </div>

          {/* Checkbox & Forgot Password */}
          <div className="flex items-center justify-between text-[10px] pt-1">
            <label className="flex items-center gap-1.5 text-slate-600 cursor-pointer">
              <input type="checkbox" defaultChecked className="accent-[#F15A24] rounded size-3" />
              <span>Remember me</span>
            </label>
            <span className="text-[#F15A24] font-semibold cursor-pointer">
              Forgot password?
            </span>
          </div>

          {/* Login Button */}
          <button className="w-full bg-[#F15A24] text-white font-semibold py-2.5 rounded-xl text-xs shadow-md hover:bg-[#D9440F] transition-all">
            Login
          </button>
        </div>

        {/* Create Account link */}
        <p className="text-[10px] text-center text-slate-600 mt-3">
          Don’t have an account?{" "}
          <span className="text-[#F15A24] font-bold cursor-pointer">
            Create Account
          </span>
        </p>

        {/* Divider */}
        <div className="flex items-center my-3">
          <div className="flex-1 h-px bg-slate-200" />
          <span className="px-2 text-[10px] text-slate-400">or</span>
          <div className="flex-1 h-px bg-slate-200" />
        </div>

        {/* Google Login */}
        <button className="w-full bg-white border border-slate-300 text-slate-700 font-medium py-2 rounded-xl text-[11px] flex items-center justify-center gap-2 hover:bg-slate-50 transition-all">
          <svg className="size-3.5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
          </svg>
          Continue with Google
        </button>
      </div>
    </div>
  );
}

// ── Screen 4: Vezy Home Marketplace Dashboard ──
export function ScreenCommunity() {
  const categories = [
    { name: "Aircon", icon: Wind, color: "text-[#0066FF]", bg: "bg-blue-50" },
    { name: "Electrician", icon: Zap, color: "text-[#F15A24]", bg: "bg-orange-50" },
    { name: "Plumber", icon: Droplets, color: "text-sky-600", bg: "bg-sky-50" },
    { name: "Deep Cleaning", icon: Sparkles, color: "text-emerald-600", bg: "bg-emerald-50" },
    { name: "Upholstery", icon: Layers, color: "text-amber-600", bg: "bg-amber-50" },
    { name: "Handyman", icon: Wrench, color: "text-[#0066FF]", bg: "bg-indigo-50" }
  ];

  return (
    <div className="h-full w-full bg-[#FAFBFD] flex flex-col justify-between relative overflow-hidden select-none">
      <StatusBar />

      {/* Top Header Bar */}
      <div className="px-4 pt-1 pb-2 flex items-center justify-between bg-white border-b border-slate-100">
        <div className="flex items-center gap-2">
          {/* Avatar */}
          <div className="relative size-9 rounded-full overflow-hidden border-2 border-[#F15A24]">
            <Image
              src="/vezy_technician.png"
              alt="Hassan Ali"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-1 text-[10px] text-slate-500 font-medium">
              <span className="text-[#F15A24]">📍</span> Hanoi City, Vietnam
              <ChevronDown className="size-3 text-slate-400" />
            </div>
            <h4 className="text-xs font-bold text-slate-900 leading-tight">
              Hi, Hassan Ali
            </h4>
          </div>
        </div>

        {/* Notification Bell */}
        <div className="relative size-8 bg-orange-50 rounded-full flex items-center justify-center">
          <Bell className="size-4 text-[#F15A24]" />
          <span className="absolute top-1 right-1 size-2 bg-[#F15A24] rounded-full ring-2 ring-white" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-3 no-scrollbar">
        {/* Search Bar */}
        <div className="bg-white border border-slate-200 rounded-xl px-3 py-2 flex items-center gap-2 shadow-sm">
          <Search className="size-4 text-slate-400" />
          <span className="text-[11px] text-slate-400">Search for services</span>
        </div>

        {/* Promo Banner Card */}
        <div className="relative bg-gradient-to-r from-[#F15A24] to-[#FF7A45] rounded-2xl p-3.5 text-white overflow-hidden shadow-md">
          <div className="relative z-10 max-w-[62%]">
            <span className="bg-white/20 backdrop-blur-md text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Special Offer
            </span>
            <h3 className="text-lg font-black mt-1 leading-tight text-white">
              25% OFF
            </h3>
            <p className="text-[10px] text-white/90 font-medium mt-0.5">
              Grab this exclusive offer
            </p>
            <button className="mt-2.5 bg-white text-[#F15A24] text-[10px] font-bold px-3 py-1.5 rounded-lg shadow-sm hover:bg-slate-50">
              Book Now
            </button>
          </div>

          {/* Banner Graphic */}
          <div className="absolute right-[-10px] bottom-[-10px] w-[130px] h-[130px]">
            <Image
              src="/vezy_promo_tech.png"
              alt="Promo Technician"
              fill
              className="object-contain object-bottom"
            />
          </div>
        </div>

        {/* Categories Header */}
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-slate-900">Service Categories</h4>
          <span className="text-[10px] font-bold text-[#F15A24] cursor-pointer">
            See All
          </span>
        </div>

        {/* Grid of Service Cards */}
        <div className="grid grid-cols-3 gap-2">
          {categories.map((cat) => {
            const IconComp = cat.icon;
            return (
              <div
                key={cat.name}
                className="bg-white border border-slate-100 rounded-xl p-2.5 flex flex-col items-center justify-center text-center shadow-xs hover:border-[#F15A24]/30 transition-all cursor-pointer"
              >
                <div className={`size-8 rounded-lg ${cat.bg} flex items-center justify-center mb-1.5`}>
                  <IconComp className={`size-4.5 ${cat.color}`} />
                </div>
                <span className="text-[10px] font-bold text-slate-800 leading-tight">
                  {cat.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Custom Bottom Navigation Bar */}
      <div className="bg-white border-t border-slate-200 px-4 py-2 flex items-center justify-between text-slate-400 z-40">
        <div className="flex items-center gap-1.5 bg-[#F15A24] text-white px-3 py-1.5 rounded-full font-bold text-[10px]">
          <Home className="size-3.5 text-white" />
          <span>Home</span>
        </div>
        <div className="flex flex-col items-center gap-0.5 text-slate-400 hover:text-[#F15A24]">
          <MessageSquare className="size-4" />
          <span className="text-[9px] font-medium">Message</span>
        </div>
        <div className="flex flex-col items-center gap-0.5 text-slate-400 hover:text-[#F15A24]">
          <Calendar className="size-4" />
          <span className="text-[9px] font-medium">Booking</span>
        </div>
        <div className="flex flex-col items-center gap-0.5 text-slate-400 hover:text-[#F15A24]">
          <Settings className="size-4" />
          <span className="text-[9px] font-medium">Settings</span>
        </div>
      </div>
    </div>
  );
}

// ── Export Aliases for Vezy App Screens ──
export { ScreenSplash as ScreenOnboardingCleaner };
export { ScreenDevotion as ScreenOnboardingTech };
export { ScreenAsk as ScreenSignIn };
export { ScreenCommunity as ScreenHomeDashboard };

