import { ArrowRight, CheckCircle2, Users, Clock, BookOpen, Zap } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll for header effects
  window.addEventListener("scroll", () => {
    setIsScrolled(window.scrollY > 50);
  });

  const handleCtaClick = () => {
    // Redirect to advertiser landing page
    window.location.href = "https://nextjobavailable.com/beginner";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
      {/* Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-md" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">J</span>
            </div>
            <span className="font-bold text-lg text-gray-900">JobFinder</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-700">
            <a href="#benefits" className="hover:text-blue-600 transition">
              Why Us
            </a>
            <a href="#cta" className="hover:text-blue-600 transition">
              Get Started
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-orange-500/10" />
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Start Your
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500">
                  Remote Job Journey
                </span>
                Today!
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Ready for a change? Discover flexible work-from-home opportunities that require no prior experience. Start immediately and take control of your career.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={handleCtaClick}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  Explore Remote Jobs
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={handleCtaClick}
                  className="px-8 py-4 border-2 border-blue-600 text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-all duration-300"
                >
                  Learn More
                </button>
              </div>
              <p className="text-sm text-gray-500">
                ✓ No credit card required • ✓ 100% Free • ✓ Takes 2 minutes
              </p>
            </div>

            {/* Right Visual */}
            <div className="hidden md:flex items-center justify-center">
              <div className="relative w-full max-w-md">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000" />

                {/* Card */}
                <div className="relative bg-white rounded-2xl shadow-2xl p-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Zap className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Quick Start</p>
                      <p className="text-sm text-gray-500">2 minutes to apply</p>
                    </div>
                  </div>
                  <div className="h-px bg-gray-200" />
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700">No experience needed</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700">Work from home</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700">Flexible schedule</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Us?
            </h2>
            <p className="text-lg text-gray-600">
              Join thousands of remote workers earning from home
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Benefit 1 */}
            <div className="p-8 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                No Prior Experience
              </h3>
              <p className="text-gray-700">
                We welcome beginners. Comprehensive training provided to help you succeed.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="p-8 rounded-xl bg-gradient-to-br from-orange-50 to-orange-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Choose Your Hours
              </h3>
              <p className="text-gray-700">
                Work when you want. Perfect for students, parents, or anyone seeking flexibility.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="p-8 rounded-xl bg-gradient-to-br from-green-50 to-green-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Training Included
              </h3>
              <p className="text-gray-700">
                We provide all the tools and training you need to get started immediately.
              </p>
            </div>

            {/* Benefit 4 */}
            <div className="p-8 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Start Immediately
              </h3>
              <p className="text-gray-700">
                Begin earning within days. Fast onboarding process with no delays.
              </p>
            </div>

            {/* Benefit 5 */}
            <div className="p-8 rounded-xl bg-gradient-to-br from-pink-50 to-pink-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-pink-600 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Screened Opportunities
              </h3>
              <p className="text-gray-700">
                We verify all job listings to ensure they're legitimate and safe.
              </p>
            </div>

            {/* Benefit 6 */}
            <div className="p-8 rounded-xl bg-gradient-to-br from-cyan-50 to-cyan-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-cyan-600 rounded-lg flex items-center justify-center mb-4">
                <ArrowRight className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Unlimited Earning
              </h3>
              <p className="text-gray-700">
                The more you work, the more you earn. No caps on your income potential.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">Join Thousands of Remote Workers</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <p className="text-4xl font-bold mb-2">50K+</p>
              <p className="text-blue-100">Active Remote Workers</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">1000+</p>
              <p className="text-blue-100">Job Opportunities</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">$2M+</p>
              <p className="text-blue-100">Earned by Members</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Start Your Remote Job Journey?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Take the first step today. It only takes 2 minutes to get started and explore hundreds of remote job opportunities.
          </p>
          <button
            onClick={handleCtaClick}
            className="px-10 py-5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold text-lg rounded-lg hover:shadow-xl hover:scale-105 transition-all duration-300 inline-flex items-center gap-2 group"
          >
            Get Started Now
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="text-sm text-gray-500 mt-6">
            No credit card required • 100% Free • Takes 2 minutes
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-bold mb-4">About Us</h4>
              <p className="text-sm">
                We connect job seekers with remote work opportunities from verified employers.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#benefits" className="hover:text-white transition">
                    Benefits
                  </a>
                </li>
                <li>
                  <a href="#cta" className="hover:text-white transition">
                    Get Started
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contact</h4>
              <p className="text-sm">
                Email: support@jobfinder.com
                <br />
                Phone: (888) 683-3513
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>
              &copy; 2026 JobFinder. All rights reserved. | Helping people find remote work opportunities.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
