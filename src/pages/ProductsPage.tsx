import { Bot, Brain, LineChart, Cpu, Eye, Zap, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CalendlyModal from "@/components/CalendlyModal";
import ContactSalesModal from "@/components/ContactSalesModal";
import { useState } from "react";

const ProductsPage = () => {
  const [isCalendlyOpen, setIsCalendlyOpen] = useState(false);
  const [isContactSalesOpen, setIsContactSalesOpen] = useState(false);
  
  const products = [
    {
      id: "support-assistant-ai",
      icon: Bot,
      name: "SupportAssistant AI",
      tagline: "Intelligent Business Support Companion",
      description: "Our flagship AI-powered support assistant that revolutionizes how businesses handle customer inquiries, technical support, and internal operations. Built with advanced conversational AI that understands context and provides intelligent, personalized responses.",
      features: [
        "24/7 Intelligent Customer Support",
        "Multi-language Business Communication",
        "Advanced Context Understanding",
        "CRM & Helpdesk Integration",
        "Custom Business Logic Training",
        "Real-time Analytics & Insights"
      ],
      color: "from-cyan-500 to-blue-500",
      badge: "Flagship Product"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse-slow" />

        <div className="container px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6 animate-fade-in">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">AI-Powered Solutions</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
              Our <span className="text-gradient">AI Products</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8 animate-fade-in-up max-w-3xl mx-auto">
              Cutting-edge artificial intelligence solutions designed to solve real-world challenges 
              and drive innovation across industries
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="container px-4">
          <div className="flex justify-center">
            <div className="max-w-2xl w-full">
              {products.map((product, index) => (
                <Link
                  key={product.id}
                  to={`/rag`}
                  className="group relative block"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative h-full p-8 rounded-xl bg-card border border-border transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 overflow-hidden">
                    {/* Badge */}
                    {product.badge && (
                      <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                        {product.badge}
                      </div>
                    )}

                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                    {/* Icon */}
                    <div className={`w-20 h-20 rounded-xl bg-gradient-to-br ${product.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-smooth shadow-lg`}>
                      <product.icon className="w-10 h-10 text-white" />
                    </div>

                    {/* Content */}
                    <div className="relative z-10">
                      <h3 className="text-3xl font-bold mb-3 group-hover:text-primary transition-smooth">
                        {product.name}
                      </h3>
                      
                      <p className="text-lg text-primary font-semibold mb-6">
                        {product.tagline}
                      </p>

                      <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
                        {product.description}
                      </p>

                      {/* Features */}
                      <ul className="space-y-3 mb-8">
                        {product.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-3 text-base">
                            <Check className="w-5 h-5 text-primary flex-shrink-0" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* CTA */}
                      <div className="flex items-center gap-2 text-primary font-semibold text-lg group-hover:gap-4 transition-all">
                        Learn More
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative p-12 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 text-center overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern opacity-10" />
              
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to Transform Your Business?
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Let's discuss how our AI solutions can help you achieve your goals
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 btn-glow"
                    onClick={() => setIsCalendlyOpen(true)}
                  >
                    Schedule a Demo
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    className="border-primary/50"
                    onClick={() => setIsContactSalesOpen(true)}
                  >
                    Contact Sales
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
      
      {/* Calendly Modal */}
      <CalendlyModal 
        isOpen={isCalendlyOpen}
        onClose={() => setIsCalendlyOpen(false)}
        calendlyUrl="https://calendly.com/robinazizoglu" // Bu URL'yi kendi Calendly URL'nizle değiştirin
      />
      
      <ContactSalesModal
        isOpen={isContactSalesOpen}
        onClose={() => setIsContactSalesOpen(false)}
      />
    </div>
  );
};

export default ProductsPage;