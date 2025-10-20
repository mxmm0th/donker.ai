import { Github, Linkedin, Instagram } from "lucide-react";

const XIcon = () => (
  <svg 
    viewBox="0 0 24 24" 
    className="w-5 h-5" 
    fill="currentColor"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);


const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <>
    <footer className="bg-card/30 border-t border-border py-12">
      <div className="container px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-cyan">
                <span className="text-xl font-bold text-background">D</span>
              </div>
              <span className="text-2xl font-bold">
                Donker<span className="text-gradient">.ai</span>
              </span>
            </div>
            <p className="text-muted-foreground max-w-md">
              Pioneering the future of artificial intelligence with cutting-edge solutions 
              that transform industries and empower innovation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#about" className="text-muted-foreground hover:text-primary transition-smooth">
                  About Us
                </a>
              </li>
              <li>
                <a href="#products" className="text-muted-foreground hover:text-primary transition-smooth">
                  Products
                </a>
              </li>
              <li>
                <a href="#vision" className="text-muted-foreground hover:text-primary transition-smooth">
                  Vision
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-primary transition-smooth">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-bold mb-4">Connect</h3>
            <div className="flex gap-4">
              
                 <a
                href="https://linkedin.com/company/donker-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-muted-foreground transition-all hover:bg-primary/20 hover:text-[#0A66C2] hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/donker-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-muted-foreground transition-all hover:bg-primary/20 hover:text-[#6e5494] hover:scale-110"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>


              <a
                href="https://instagram.com/donker.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-muted-foreground transition-all hover:bg-primary/20 hover:text-[#E4405F] hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>   
              
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border text-center text-muted-foreground">
          <p>© {currentYear} Donker.ai. All rights reserved.</p>
        </div>
      </div>
    </footer>
    </>
  );
};

export default Footer;