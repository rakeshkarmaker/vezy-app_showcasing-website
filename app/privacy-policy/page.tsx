import { Header } from "@/components/sections/header";
import { Footer } from "@/components/sections/footer";

export default function PrivacyPolicy() {
  return (
    <div className="bg-background min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-6 pt-32 pb-24 w-full">
        <div className="mb-12">
          <h1 className="heading-section text-4xl md:text-5xl mb-4 text-slate-900">Privacy Policy – Vezy</h1>
          <p className="text-slate-500 text-sm">Effective Date: June 24, 2026</p>
        </div>

        <div className="space-y-8 text-slate-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">Privacy Overview</h2>
            <p className="mb-6">We are committed to protecting your privacy and security. This policy explains what information we collect, how we use it to provide home service bookings, and your user rights.</p>
            
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Our Commitment</h3>
            <div className="space-y-4">
              <div>
                <strong className="text-slate-900 flex items-center gap-2">🔒 Secure Authentication</strong>
                <p>Vezy uses industry-standard encryption for your email, phone, and booking history.</p>
              </div>
              <div>
                <strong className="text-slate-900 flex items-center gap-2">🚫 No Selling Data</strong>
                <p>We never sell your personal contact or location data to third parties.</p>
              </div>
              <div>
                <strong className="text-slate-900 flex items-center gap-2">📍 Precise Booking Location</strong>
                <p>Location data is used solely to match you with top-rated local service technicians.</p>
              </div>
            </div>
          </section>

          <hr className="border-slate-200" />

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">1. Overview</h2>
            <p className="mb-4">
              This Privacy Policy describes how Vezy Inc. ("we", "us", or "our") collects, uses, and shares information when you use the Vezy mobile application and website.
            </p>
          </section>

          <hr className="border-slate-200" />

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">2. Data We Collect</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Account Info:</strong> Name, email address, phone number, and account preferences.</li>
              <li><strong>Booking Details:</strong> Selected service category, address, scheduled time, and provider reviews.</li>
              <li><strong>Location Data:</strong> Used for real-time technician GPS tracking and nearby service matching.</li>
              <li><strong>Payment Data:</strong> Processed securely via encrypted PCI-compliant payment gateways.</li>
            </ul>
          </section>

          <hr className="border-slate-200" />

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">3. Contact Us</h2>
            <p className="mb-2"><strong>Email:</strong> <a href="mailto:support@vezyapp.com" className="text-[#F15A24] underline">support@vezyapp.com</a></p>
            <p className="mb-8"><strong>Company:</strong> Vezy Inc.</p>
            <p className="text-sm border-t border-slate-200 pt-6">© 2026 Vezy Inc. All rights reserved.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
