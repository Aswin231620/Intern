import { Navbar } from '@/components/navbar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Sparkles, ShieldCheck, Zap, Users } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1 text-center lg:text-left space-y-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  <Sparkles className="w-4 h-4" />
                  <span>The future of academic profiles</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-headline font-bold leading-tight tracking-tight">
                  Empowering <span className="text-primary underline decoration-accent/30 decoration-8 underline-offset-4">Educators</span> to Reach Further
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0">
                  EduHub Pro is the professional ecosystem designed specifically for university teachers. 
                  Manage your academic profile, discover peers, and craft a compelling teaching philosophy with AI.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                  <Link href="/register">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6 rounded-xl shadow-lg shadow-primary/20 transition-all hover:-translate-y-1">
                      Get Started Free
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                  <Link href="/teachers">
                    <Button variant="outline" size="lg" className="text-lg px-8 py-6 rounded-xl hover:bg-secondary">
                      View Directory
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="flex-1 relative">
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                  <Image 
                    src="https://images.unsplash.com/photo-1541339907198-e087563ef3f2?auto=format&fit=crop&w=800&q=80"
                    alt="Academic Excellence"
                    width={800}
                    height={600}
                    className="object-cover w-full h-[400px]"
                    priority
                    data-ai-hint="university campus"
                  />
                </div>
                {/* Decorative blobs */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 blur-3xl rounded-full" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 blur-3xl rounded-full" />
              </div>
            </div>
          </div>
        </section>

        {/* Feature Highlights */}
        <section className="bg-white py-20">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl font-headline font-bold">Comprehensive Tools for Teachers</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">Everything you need to showcase your academic journey and connect with the educational community.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Verified Profiles',
                  description: 'Build a comprehensive teacher profile with validated university credentials.',
                  icon: ShieldCheck,
                  color: 'text-primary bg-primary/10'
                },
                {
                  title: 'Philosophy Engine',
                  description: 'Generate professional teaching statements in seconds using our AI-powered tool.',
                  icon: Zap,
                  color: 'text-accent bg-accent/10'
                },
                {
                  title: 'Peer Networking',
                  description: 'Connect with fellow educators across universities and departments globally.',
                  icon: Users,
                  color: 'text-blue-500 bg-blue-500/10'
                }
              ].map((feature, i) => (
                <div key={i} className="p-8 rounded-2xl bg-background border hover:shadow-xl transition-shadow group">
                  <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform", feature.color)}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-headline font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-background border-t py-12">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>© 2024 EduHub Pro. Professional Platform for Educators.</p>
        </div>
      </footer>
    </div>
  );
}