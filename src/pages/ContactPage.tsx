import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Linkedin, Github, Instagram, Mail, User, MessageSquare } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ShinyText from "@/components/ui/ShinyText";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState<Partial<typeof formData>>({});

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<typeof formData> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.subject.trim()) {
      newErrors.subject = "Subject selection is required";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Handle form submission here
      console.log("Form submitted:", formData);
      // You can add your form submission logic here
    }
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://linkedin.com/company/donker-ai",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10"
    },
    {
      name: "GitHub",
      icon: Github,
      url: "https://github.com/donker-ai",
      color: "text-gray-400",
      bgColor: "bg-gray-500/10"
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://instagram.com/donker.ai",
      color: "text-pink-500",
      bgColor: "bg-pink-500/10"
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
              <Mail className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Contact</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
              Let's Connect and{" "}
              <span className="text-gradient">Build the Future</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8 animate-fade-in-up max-w-3xl mx-auto">
              Get in touch with us for your AI and software solutions. 
              We're here to bring your projects to life.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Social Media */}
      <section className="py-20">
        <div className="container px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="space-y-8">
                <div className="text-center lg:text-left">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Send a Message
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Fill out the form to discuss your project
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="flex items-center gap-2 text-lg">
                      <User className="w-5 h-5" />
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="Your full name"
                      className={`h-12 text-lg ${errors.name ? "border-red-500" : ""}`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center gap-2 text-lg">
                      <Mail className="w-5 h-5" />
                      Business Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="example@company.com"
                      className={`h-12 text-lg ${errors.email ? "border-red-500" : ""}`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm">{errors.email}</p>
                    )}
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <Label htmlFor="subject" className="flex items-center gap-2 text-lg">
                      <MessageSquare className="w-5 h-5" />
                      Subject *
                    </Label>
                    <Select value={formData.subject} onValueChange={(value) => handleInputChange("subject", value)}>
                      <SelectTrigger className={`h-12 text-lg ${errors.subject ? "border-red-500" : ""}`}>
                        <SelectValue placeholder="Select a subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Question</SelectItem>
                        <SelectItem value="partnership">Partnership</SelectItem>
                        <SelectItem value="media">Press/Media</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.subject && (
                      <p className="text-red-500 text-sm">{errors.subject}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <Label htmlFor="message" className="flex items-center gap-2 text-lg">
                      <MessageSquare className="w-5 h-5" />
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      placeholder="Share details about your project..."
                      className={`min-h-[120px] text-lg resize-none ${errors.message ? "border-red-500" : ""}`}
                    />
                    {errors.message && (
                      <p className="text-red-500 text-sm">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-cyan transition-smooth text-xl py-6 hover:scale-105"
                  >
                    Send Message
                  </Button>
                </form>
              </div>

              {/* Social Media & Additional Info */}
              <div className="space-y-8">
                <div className="text-center lg:text-left">
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Follow Us on Social Media
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Stay updated with our latest projects and developments
                  </p>
                </div>

                {/* Social Media Links */}
                <div className="grid grid-cols-1 gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className={`w-12 h-12 rounded-full ${social.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <social.icon className={`w-6 h-6 ${social.color}`} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                          {social.name}
                        </h3>
                        <p className="text-muted-foreground text-sm">
                          @donker.ai
                        </p>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Additional Contact Info */}
                <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Mail className="w-5 h-5 text-primary" />
                    Quick Contact
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    For urgent matters, you can send a direct email:
                  </p>
                  <a 
                    href="mailto:hello@donker.ai"
                    className="text-primary hover:text-primary/80 font-semibold transition-colors"
                  >
                    hello@donker.ai
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
