import dynamic from 'next/dynamic';
import Link from 'next/link';

const Navbar = dynamic(() => import('@/components/landing/Navbar'));
const Hero = dynamic(() => import('@/components/landing/Hero'));
const Features = dynamic(() => import('@/components/landing/Features'));

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      
      {/* Stats Section */}
      <section className="py-20 bg-brand-primary text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold mb-2">50k+</div>
            <div className="text-blue-100 text-sm">Complaints Resolved</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">12s</div>
            <div className="text-blue-100 text-sm">Avg. Routing Time</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">98%</div>
            <div className="text-blue-100 text-sm">Accuracy Rate</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">24/7</div>
            <div className="text-blue-100 text-sm">Active Monitoring</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="rounded-[3rem] bg-slate-900 p-12 md:p-20 text-center relative overflow-hidden border border-white/10 shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/20 rounded-full blur-[100px]" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to make your city better?</h2>
              <p className="text-slate-400 mb-10 max-w-xl mx-auto">
                Join thousands of citizens and officials in building a more efficient and transparent smart city.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/register"
                  className="px-8 py-4 rounded-2xl bg-white text-slate-900 font-bold hover:bg-slate-200 transition-all shadow-xl shadow-white/10"
                >
                  Join as Citizen
                </Link>
                <Link
                  href="/login?role=officer"
                  className="px-8 py-4 rounded-2xl bg-slate-800 text-white font-bold border border-white/10 hover:bg-slate-700 transition-all"
                >
                  Officer Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold">Resolve<span className="text-brand-primary">X</span></span>
            <span className="text-xs text-muted-foreground ml-2">© 2026 Smart City Governance.</span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-brand-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-brand-primary">Terms of Service</Link>
            <Link href="#" className="hover:text-brand-primary">Contact Us</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
