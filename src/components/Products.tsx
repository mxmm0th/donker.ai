import { Bot, Database, Eye, MessageSquare, Workflow } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Products = () => {
  const products = [
    {
      icon: Bot,
      title: "Intelligent Automation",
      description: "AI-powered workflow automation that learns and adapts to your business processes, reducing manual tasks by up to 80%."
    },
    {
      icon: Database,
      title: "Predictive Analytics",
      description: "Advanced machine learning models that forecast trends, identify opportunities, and enable data-driven decision making."
    },
    {
      icon: Eye,
      title: "Computer Vision",
      description: "State-of-the-art visual recognition systems for quality control, security, and intelligent monitoring applications."
    },
    {
      icon: MessageSquare,
      title: "Natural Language AI",
      description: "Sophisticated NLP solutions for customer service, content analysis, and intelligent conversation systems."
    },
    {
      icon: Workflow,
      title: "AI Integration Platform",
      description: "Seamless integration of AI capabilities into your existing infrastructure with our enterprise-grade API platform."
    }
  ];

  return (

    <section id="products" className="py-24">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 animate-fade-in-up">
            Our <span className="text-gradient">AI Solutions</span>
          </h2>
          
          <p className="text-lg text-muted-foreground text-center mb-16 max-w-3xl mx-auto animate-fade-in-up">
            Cutting-edge AI products designed to solve real-world challenges and drive innovation across industries
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <Card 
                key={index}
                className="bg-card border-border hover:border-primary/50 transition-smooth group hover:glow-cyan animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <product.icon className="w-10 h-10 mb-4 text-primary group-hover:scale-110 transition-smooth" />
                  <CardTitle className="text-xl">{product.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {product.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;