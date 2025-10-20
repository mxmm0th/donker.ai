import { Target, Users, Zap, Lightbulb, Shield, Award } from "lucide-react";

const Vision = () => {
  return (
    <section id="vision" className="py-24 bg-card/30 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
      
      <div className="container px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Mission & <span className="text-gradient">Vision</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Our Mission */}
            <div className="animate-fade-in-up">
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <span className="w-2 h-8 bg-primary mr-4 rounded" />
                Our Mission
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our mission is to transform AI and custom software engineering into an artisan-crafted masterpiece. With a bold and visionary approach, we push past conventional limits, delivering not just technology, but measurable digital solutions that establish our partners as industry leaders. Donker.ai is the home for custom-built solutions that shape tomorrow's leadership today.
              </p>
            </div>

            {/* Our Vision */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <span className="w-2 h-8 bg-secondary mr-4 rounded" />
                Our Vision
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our vision is to become the global benchmark for custom-built software and AI solutions engineered from the ground up to solve complex needs. We envision a future where, by partnering with us, every client ascends to undisputed leadership within their industry. To realize this, we aim to redefine the boundaries of technology daily, driven by a young, passionate, and engineering-excellence-focused team.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="glass p-6 rounded-lg text-center transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/50 border border-transparent">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110">
                <Lightbulb className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-xl font-bold mb-2">Innovation</h4>
              <p className="text-muted-foreground text-sm">
                Pushing the boundaries of what's possible with AI
              </p>
            </div>

            <div className="glass p-6 rounded-lg text-center transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-secondary/20 hover:border-secondary/50 border border-transparent">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110">
                <Shield className="w-8 h-8 text-secondary" />
              </div>
              <h4 className="text-xl font-bold mb-2">Ethics</h4>
              <p className="text-muted-foreground text-sm">
                Building AI that serves humanity responsibly
              </p>
            </div>

            <div className="glass p-6 rounded-lg text-center transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-accent/20 hover:border-accent/50 border border-transparent">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110">
                <Award className="w-8 h-8 text-accent" />
              </div>
              <h4 className="text-xl font-bold mb-2">Excellence</h4>
              <p className="text-muted-foreground text-sm">
                Delivering world-class solutions and support
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;