import { useEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose, DialogPortal, DialogOverlay } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Mail, Building, X } from "lucide-react";
import ShinyText from "@/components/ui/ShinyText";
import heroBackground from "@/assets/hero-bg.jpg";
import { cn } from "@/lib/utils";

interface CalendlyModalProps {
  isOpen: boolean;
  onClose: () => void;
  calendlyUrl?: string;
}

interface UserInfo {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
}

const CalendlyModal = ({ isOpen, onClose, calendlyUrl = "https://calendly.com/your-username" }: CalendlyModalProps) => {
  const calendlyRef = useRef<HTMLDivElement>(null);
  const [userInfo, setUserInfo] = useState<UserInfo>({
    firstName: "",
    lastName: "",
    email: "",
    company: ""
  });
  const [showCalendly, setShowCalendly] = useState(false);
  const [errors, setErrors] = useState<Partial<UserInfo>>({});

  // Form validasyonu
  const validateForm = (): boolean => {
    const newErrors: Partial<UserInfo> = {};
    
    if (!userInfo.firstName.trim()) {
      newErrors.firstName = "İsim gereklidir";
    }
    if (!userInfo.lastName.trim()) {
      newErrors.lastName = "Soyisim gereklidir";
    }
    if (!userInfo.email.trim()) {
      newErrors.email = "E-posta gereklidir";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userInfo.email)) {
      newErrors.email = "Geçerli bir e-posta adresi giriniz";
    }
    if (!userInfo.company.trim()) {
      newErrors.company = "Şirket adı gereklidir";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Calendly'yi başlat
  const startCalendly = () => {
    if (!validateForm()) return;
    
    setShowCalendly(true);
    
    // Calendly script'ini dinamik olarak yükle
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.head.appendChild(script);

    // Widget'ı başlat
    const initCalendly = () => {
      if (window.Calendly && calendlyRef.current) {
        window.Calendly.initInlineWidget({
          url: calendlyUrl,
          parentElement: calendlyRef.current,
          prefill: {
            name: `${userInfo.firstName} ${userInfo.lastName}`,
            email: userInfo.email,
            customAnswers: {
              a1: userInfo.company
            }
          },
          utm: {}
        });
      }
    };

    // Script yüklendikten sonra widget'ı başlat
    script.onload = initCalendly;
  };

  // Modal kapatıldığında state'leri sıfırla
  useEffect(() => {
    if (!isOpen) {
      setShowCalendly(false);
      setUserInfo({
        firstName: "",
        lastName: "",
        email: "",
        company: ""
      });
      setErrors({});
      // Calendly widget'ını temizle
      if (calendlyRef.current) {
        calendlyRef.current.innerHTML = "";
      }
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogPortal>
        <DialogOverlay className="fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <div 
          className={cn(
            "fixed left-[50%] top-[50%] z-50 grid w-full max-w-5xl h-[85vh] translate-x-[-50%] translate-y-[-50%] gap-4 border border-white/20 bg-transparent shadow-none duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-2xl",
            isOpen ? "data-[state=open]" : "data-[state=closed]"
          )}
        >
        {/* Arka Plan */}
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

        {/* Özel Kapatma Butonu */}
        <DialogClose className="absolute right-6 top-6 z-20 rounded-full p-2 bg-white/10 hover:bg-white/20 text-white transition-colors">
          <X className="h-6 w-6" />
          <span className="sr-only">Close</span>
        </DialogClose>

        {/* İçerik */}
        <div className="relative z-10 h-full flex flex-col">
          {/* Header */}
          <DialogHeader className="p-8 pb-4">
            <div className="text-center">
              <DialogTitle className="text-4xl md:text-5xl font-bold mb-4 text-white">
                Schedule a Demo
              </DialogTitle>
            </div>
          </DialogHeader>
          
          {/* Form veya Calendly */}
          <div className="flex-1 px-8 pb-8">
            {!showCalendly ? (
              <div className="flex flex-col items-center justify-center h-full">
                <div className="max-w-2xl w-full">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-semibold mb-3 text-white">
                      Enter your information for the demo
                    </h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* İsim */}
                    <div className="space-y-3">
                      <Label htmlFor="firstName" className="text-white/90 flex items-center gap-2 text-lg">
                        <User className="w-5 h-5" />
                        First Name *
                      </Label>
                      <Input
                        id="firstName"
                        value={userInfo.firstName}
                        onChange={(e) => setUserInfo(prev => ({ ...prev, firstName: e.target.value }))}
                        placeholder="Enter your first name"
                        className={`bg-background/20 border-white/20 text-white placeholder:text-white/60 focus:border-primary focus:ring-primary/50 h-12 text-lg ${errors.firstName ? "border-red-500" : ""}`}
                      />
                      {errors.firstName && (
                        <p className="text-red-400 text-sm">{errors.firstName}</p>
                      )}
                    </div>

                    {/* Soyisim */}
                    <div className="space-y-3">
                      <Label htmlFor="lastName" className="text-white/90 flex items-center gap-2 text-lg">
                        <User className="w-5 h-5" />
                        Last Name *
                      </Label>
                      <Input
                        id="lastName"
                        value={userInfo.lastName}
                        onChange={(e) => setUserInfo(prev => ({ ...prev, lastName: e.target.value }))}
                        placeholder="Enter your last name"
                        className={`bg-background/20 border-white/20 text-white placeholder:text-white/60 focus:border-primary focus:ring-primary/50 h-12 text-lg ${errors.lastName ? "border-red-500" : ""}`}
                      />
                      {errors.lastName && (
                        <p className="text-red-400 text-sm">{errors.lastName}</p>
                      )}
                    </div>

                    {/* E-posta */}
                    <div className="space-y-3">
                      <Label htmlFor="email" className="text-white/90 flex items-center gap-2 text-lg">
                        <Mail className="w-5 h-5" />
                        Email *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={userInfo.email}
                        onChange={(e) => setUserInfo(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="example@email.com"
                        className={`bg-background/20 border-white/20 text-white placeholder:text-white/60 focus:border-primary focus:ring-primary/50 h-12 text-lg ${errors.email ? "border-red-500" : ""}`}
                      />
                      {errors.email && (
                        <p className="text-red-400 text-sm">{errors.email}</p>
                      )}
                    </div>

                    {/* Şirket */}
                    <div className="space-y-3">
                      <Label htmlFor="company" className="text-white/90 flex items-center gap-2 text-lg">
                        <Building className="w-5 h-5" />
                        Company *
                      </Label>
                      <Input
                        id="company"
                        value={userInfo.company}
                        onChange={(e) => setUserInfo(prev => ({ ...prev, company: e.target.value }))}
                        placeholder="Enter your company name"
                        className={`bg-background/20 border-white/20 text-white placeholder:text-white/60 focus:border-primary focus:ring-primary/50 h-12 text-lg ${errors.company ? "border-red-500" : ""}`}
                      />
                      {errors.company && (
                        <p className="text-red-400 text-sm">{errors.company}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-center mt-10">
                    <Button 
                      onClick={startCalendly}
                      size="lg"
                      className="bg-primary text-primary-foreground hover:bg-primary/90 glow-cyan transition-smooth text-xl px-12 py-6 hover:scale-105 shadow-2xl shadow-primary/30"
                    >
                        Open Calendar
                    </Button>
                  </div>
                  
                  <div className="mt-8 text-center">
                    <p className="text-white/70 text-sm mb-4">
                      This information will be automatically filled in Calendly
                    </p>
                    <div className="text-xl font-bold">
                      <ShinyText text="Donker.ai" speed={4} />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div 
                ref={calendlyRef}
                className="w-full h-full min-h-[600px] rounded-xl overflow-hidden bg-white"
                style={{ minHeight: "600px" }}
              />
            )}
          </div>
        </div>
        </div>
      </DialogPortal>
    </Dialog>
  );
};

// Calendly global type tanımı
declare global {
  interface Window {
    Calendly: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
        prefill: Record<string, any>;
        utm: Record<string, any>;
      }) => void;
    };
  }
}

export default CalendlyModal;
