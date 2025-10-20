import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import ShinyText from "@/components/ui/ShinyText";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNavigation = (path: string) => {
    if (path === '/') {
      navigate('/');
    } else if (path === '/products') {
      navigate('/products');
    } else {
      // Ana sayfada ise scroll yap, değilse ana sayfaya git ve scroll yap
      if (location.pathname === '/') {
        scrollToSection(path.replace('/', ''));
      } else {
        navigate('/');
        setTimeout(() => scrollToSection(path.replace('/', '')), 100);
      }
    }
  };

  const handleLogoClick = () => {
    navigate('/');
    // Ana sayfaya git ve en üste scroll yap
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-lg border-b border-border shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button onClick={handleLogoClick} className="flex items-center gap-2 group">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary flex items-center justify-center transition-smooth group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/50">
              <span className="text-primary-foreground font-bold text-xl md:text-2xl">
                D
              </span>
            </div>
            <span className="text-xl md:text-2xl font-bold">
              <ShinyText text="Donker.AI" speed={4} />
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleNavigation('/about')}
              className="text-foreground/80 hover:text-primary transition-smooth font-medium"
            >
              About
            </button>
            <button
              onClick={() => handleNavigation('/products')}
              className={`transition-smooth font-medium ${
                location.pathname === '/products' 
                  ? 'text-primary' 
                  : 'text-foreground/80 hover:text-primary'
              }`}
            >
              Products
            </button>
            <button
              onClick={() => handleNavigation('/vision')}
              className="text-foreground/80 hover:text-primary transition-smooth font-medium"
            >
              Vision
            </button>
            <button
              onClick={() => handleNavigation('/contact')}
              className="text-foreground/80 hover:text-primary transition-smooth font-medium"
            >
              Contact
            </button>
            
            <Button
              onClick={() => handleNavigation('/contact')}
              className="bg-primary text-primary-foreground hover:bg-primary/90 glow-cyan transition-smooth hover:scale-105"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 group"
            aria-label="Menu"
          >
            <span className="w-6 h-0.5 bg-foreground transition-smooth group-hover:bg-primary" />
            <span className="w-6 h-0.5 bg-foreground transition-smooth group-hover:bg-primary" />
            <span className="w-6 h-0.5 bg-foreground transition-smooth group-hover:bg-primary" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;