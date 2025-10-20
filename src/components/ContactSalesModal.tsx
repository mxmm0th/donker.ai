import { useEffect, useRef, useState } from "react";
import { Dialog, DialogClose, DialogPortal, DialogOverlay } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { User, Mail, Building, Briefcase, Phone, X } from "lucide-react";
import ShinyText from "@/components/ui/ShinyText";
import heroBackground from "@/assets/hero-bg.jpg";
import { cn } from "@/lib/utils";

interface ContactSalesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SalesFormData {
  firstName: string;
  lastName: string;
  company: string;
  industry: string;
  email: string;
  title: string;
  phone: string;
}

const ContactSalesModal = ({ isOpen, onClose }: ContactSalesModalProps) => {
  const [formData, setFormData] = useState<SalesFormData>({
    firstName: "",
    lastName: "",
    company: "",
    industry: "",
    email: "",
    title: "",
    phone: ""
  });
  const [errors, setErrors] = useState<Partial<SalesFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: keyof SalesFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<SalesFormData> = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }
    if (!formData.company.trim()) {
      newErrors.company = "Company name is required";
    }
    if (!formData.industry.trim()) {
      newErrors.industry = "Industry selection is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.title.trim()) {
      newErrors.title = "Job title is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log("Sales form submitted:", formData);
      
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        company: "",
        industry: "",
        email: "",
        title: "",
        phone: ""
      });
      setErrors({});
      onClose();
      
      // You can add success notification here
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (!isOpen) {
      setFormData({
        firstName: "",
        lastName: "",
        company: "",
        industry: "",
        email: "",
        title: "",
        phone: ""
      });
      setErrors({});
      setIsSubmitting(false);
    }
  }, [isOpen]);

  const industries = [
    "Technology",
    "Healthcare",
    "Finance",
    "Manufacturing",
    "Retail",
    "Education",
    "Real Estate",
    "Consulting",
    "Other"
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogPortal>
        <DialogOverlay className="fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <div
          className={cn(
            "fixed left-[50%] top-[50%] z-50 grid w-full max-w-4xl h-[90vh] translate-x-[-50%] translate-y-[-50%] gap-4 border border-white/20 bg-transparent shadow-none duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-2xl",
            isOpen ? "data-[state=open]" : "data-[state=closed]"
          )}
        >
          {/* Background */}
          <div
            className="absolute inset-0 z-0 rounded-2xl overflow-hidden"
            style={{
              backgroundImage: `url(${heroBackground})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background/90" />
            
            {/* Floating Particles */}
            <div className="absolute inset-0">
              {[...Array(15)].map((_, i) => (
                <div 
                  key={i} 
                  className="absolute w-1 h-1 bg-primary/40 rounded-full animate-float" 
                  style={{ 
                    left: `${Math.random() * 100}%`, 
                    top: `${Math.random() * 100}%`, 
                    animationDelay: `${Math.random() * 5}s`,
                    animationDuration: `${5 + Math.random() * 10}s`,
                  }} 
                />
              ))}
            </div>
            
            {/* Gradient Orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse-slow" />
          </div>

          {/* Close Button */}
          <DialogClose className="absolute right-6 top-6 z-20 rounded-full p-2 bg-white/10 hover:bg-white/20 text-white transition-colors">
            <X className="h-6 w-6" />
            <span className="sr-only">Close</span>
          </DialogClose>

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col overflow-y-auto">
            <div className="p-8 pb-4">
              <div className="text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                  Contact Sales
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Get personalized consultation for your business needs
                </p>
              </div>
            </div>

            <div className="flex-1 px-8 pb-8">
              <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* First Name */}
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="flex items-center gap-2 text-white">
                      <User className="w-4 h-4" />
                      First Name *
                    </Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                      placeholder="Your first name"
                      className={`bg-white/10 border-white/20 text-white placeholder:text-white/60 ${errors.firstName ? "border-red-500" : ""}`}
                    />
                    {errors.firstName && (
                      <p className="text-red-400 text-sm">{errors.firstName}</p>
                    )}
                  </div>

                  {/* Last Name */}
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="flex items-center gap-2 text-white">
                      <User className="w-4 h-4" />
                      Last Name *
                    </Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      placeholder="Your last name"
                      className={`bg-white/10 border-white/20 text-white placeholder:text-white/60 ${errors.lastName ? "border-red-500" : ""}`}
                    />
                    {errors.lastName && (
                      <p className="text-red-400 text-sm">{errors.lastName}</p>
                    )}
                  </div>

                  {/* Company */}
                  <div className="space-y-2">
                    <Label htmlFor="company" className="flex items-center gap-2 text-white">
                      <Building className="w-4 h-4" />
                      Company Name *
                    </Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => handleInputChange("company", e.target.value)}
                      placeholder="Your company name"
                      className={`bg-white/10 border-white/20 text-white placeholder:text-white/60 ${errors.company ? "border-red-500" : ""}`}
                    />
                    {errors.company && (
                      <p className="text-red-400 text-sm">{errors.company}</p>
                    )}
                  </div>

                  {/* Industry */}
                  <div className="space-y-2">
                    <Label htmlFor="industry" className="flex items-center gap-2 text-white">
                      <Building className="w-4 h-4" />
                      Industry *
                    </Label>
                    <Select value={formData.industry} onValueChange={(value) => handleInputChange("industry", value)}>
                      <SelectTrigger className={`bg-white/10 border-white/20 text-white ${errors.industry ? "border-red-500" : ""}`}>
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent className="bg-background border border-border">
                        {industries.map((industry) => (
                          <SelectItem key={industry} value={industry}>
                            {industry}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.industry && (
                      <p className="text-red-400 text-sm">{errors.industry}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center gap-2 text-white">
                      <Mail className="w-4 h-4" />
                      Business Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="example@company.com"
                      className={`bg-white/10 border-white/20 text-white placeholder:text-white/60 ${errors.email ? "border-red-500" : ""}`}
                    />
                    {errors.email && (
                      <p className="text-red-400 text-sm">{errors.email}</p>
                    )}
                  </div>

                  {/* Job Title */}
                  <div className="space-y-2">
                    <Label htmlFor="title" className="flex items-center gap-2 text-white">
                      <Briefcase className="w-4 h-4" />
                      Job Title *
                    </Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => handleInputChange("title", e.target.value)}
                      placeholder="Your job title"
                      className={`bg-white/10 border-white/20 text-white placeholder:text-white/60 ${errors.title ? "border-red-500" : ""}`}
                    />
                    {errors.title && (
                      <p className="text-red-400 text-sm">{errors.title}</p>
                    )}
                  </div>

                  {/* Phone (Optional) */}
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="phone" className="flex items-center gap-2 text-white">
                      <Phone className="w-4 h-4" />
                      Phone Number (Optional)
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder="+1 (555) 123-4567"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex justify-center mt-8">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 glow-cyan transition-smooth text-xl px-12 py-6 hover:scale-105 shadow-2xl shadow-primary/30 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Submitting..." : "Contact Sales"}
                  </Button>
                </div>

                <div className="mt-8 text-center">
                  <p className="text-white/70 text-sm mb-4">
                    Our sales consultants will reach out to you within 2 hours
                  </p>
                  <div className="text-xl font-bold">
                    <ShinyText text="Donker.ai" speed={4} />
                  </div>
                </div>

              </form>
            </div>
          </div>
        </div>
      </DialogPortal>
    </Dialog>
  );
};

export default ContactSalesModal;
