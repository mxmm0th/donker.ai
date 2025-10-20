import { Brain, Zap, Target, Users, Trophy, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();
  const features = [
    {
      icon: Brain,
      title: "Expert Team",
      description: "World-class AI researchers and engineers"
    },
    {
      icon: Zap,
      title: "Innovation First",
      description: "Pushing boundaries of what's possible"
    },
    {
      icon: Target,
      title: "Real Impact",
      description: "Delivering measurable business value"
    }
  ];

  const stats = [
    { label: "Active Projects", value: "50+", icon: Sparkles },
    { label: "Happy Clients", value: "200+", icon: Users },
    { label: "Awards", value: "15+", icon: Trophy },
  ];

  return (
    <section id="about" className="py-24 bg-card/30 relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      
      <div className="container px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
              About <span className="text-gradient">Donker.ai</span>
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed animate-fade-in-up max-w-3xl mx-auto">
              Donker.ai is at the forefront of artificial intelligence innovation, combining deep technical expertise with visionary thinking. 
              Our team of world-class AI researchers and engineers is dedicated to developing intelligent solutions that transform how businesses 
              operate and compete in the digital age. We don't just build AI—we pioneer the technologies that will define tomorrow.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mb-16">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="text-center p-6 glass rounded-lg transition-smooth hover:scale-105 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <stat.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
                <div className="text-3xl font-bold text-gradient mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Features with Glow Border */}
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="relative text-center p-8 rounded-lg bg-card border border-border transition-all duration-300 animate-fade-in-up group overflow-hidden"
                style={{ animationDelay: `${(index + 3) * 0.1}s` }}
              >
                {/* Animated border glow */}
                <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute inset-0 rounded-lg border-2 border-primary animate-border-glow" />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-smooth group-hover:scale-110">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="glass p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">Let's Build the Future Together</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Discover how our AI solutions can add value to your business. Contact our team to learn more.
              </p>
              <button 
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg btn-glow transition-smooth hover:scale-105"
                onClick={() => navigate('/contact')}
              >
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;