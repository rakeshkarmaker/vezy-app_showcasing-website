"use client";

import { useState } from "react";
import { Header } from "@/components/sections/header";
import { Footer } from "@/components/sections/footer";
import { Button } from "@/components/ui/button";

export default function HelpSupport() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <div className="bg-background min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-2xl mx-auto px-6 pt-32 pb-24 w-full">
        <div className="mb-12 text-center">
          <h1 className="heading-section text-4xl md:text-5xl mb-4 text-slate-900">Vezy Help &amp; Support</h1>
          <p className="text-slate-600 text-sm">
            Have a question about a booking, service rates, or need assistance? Send us a message and our 24/7 team will respond shortly.
          </p>
        </div>

        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-slate-200 relative overflow-hidden">
          <div className="relative z-10">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="mx-auto size-16 bg-orange-50 rounded-full flex items-center justify-center mb-6">
                  <svg className="size-8 text-[#F15A24]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Message Received!</h2>
                <p className="text-slate-600 text-sm max-w-md mx-auto">
                  Thank you for reaching out to Vezy Support. A customer specialist will be in touch with you shortly.
                </p>
                <Button 
                  onClick={() => setIsSubmitted(false)} 
                  variant="outline" 
                  className="mt-6 rounded-xl border-slate-300 text-slate-800"
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-xs font-bold text-slate-800">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#F15A24]/30 focus:border-[#F15A24] transition-colors text-slate-900 text-sm placeholder:text-slate-400"
                    placeholder="Enter your name"
                    required
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs font-bold text-slate-800">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#F15A24]/30 focus:border-[#F15A24] transition-colors text-slate-900 text-sm placeholder:text-slate-400"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject" className="block text-xs font-bold text-slate-800">
                    Topic / Booking ID
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#F15A24]/30 focus:border-[#F15A24] transition-colors text-slate-900 text-sm placeholder:text-slate-400"
                    placeholder="e.g. Booking #1042 or Aircon Service inquiry"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="description" className="block text-xs font-bold text-slate-800">
                    Message
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    data-cursor="text"
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#F15A24]/30 focus:border-[#F15A24] transition-colors text-slate-900 text-sm placeholder:text-slate-400 resize-none"
                    placeholder="Please describe how we can help you..."
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  data-cursor="SEND MESSAGE"
                  data-cursor-color="orange"
                  className="w-full bg-[#F15A24] hover:bg-[#D9440F] text-white font-bold py-3.5 rounded-xl shadow-md transition-all text-sm mt-4 cursor-pointer"
                >
                  {isSubmitting ? "Sending..." : "Submit Inquiry"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}