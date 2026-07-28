import { Header } from "@/components/sections/header";
import { Footer } from "@/components/sections/footer";

export default function TermsAndConditions() {
  return (
    <div className="bg-background min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-6 pt-32 pb-24 w-full">
        <div className="mb-12">
          <h1 className="heading-section text-4xl md:text-5xl mb-4 text-slate-900">Terms &amp; Conditions – Vezy</h1>
          <p className="text-slate-500 text-sm">Effective Date: June 24, 2026</p>
        </div>

        <div className="space-y-8 text-slate-700 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">Terms Overview</h2>
            <p>Please read these Terms &amp; Conditions carefully before using the Vezy application. By downloading or booking services through Vezy, you agree to these terms.</p>
          </section>

          <hr className="border-slate-200" />

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">1. Service Booking &amp; Upfront Pricing</h2>
            <p className="mb-4">
              Vezy acts as an on-demand home service marketplace matching clients with vetted independent local contractors for house cleaning, electrical, plumbing, aircon servicing, and handyman jobs.
            </p>
            <p>
              Prices shown in the app are fixed base rates. Final billing is displayed prior to booking confirmation.
            </p>
          </section>

          <hr className="border-slate-200" />

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">2. Satisfaction Guarantee</h2>
            <p>
              If a booked service does not meet quality standards, users may request a re-service or refund under the Vezy 100% Satisfaction Guarantee policy within 48 hours of service completion.
            </p>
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
