import { Github, Linkedin, Mail } from "lucide-react";
import { SiLeetcode } from "react-icons/si";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, url: "https://github.com/PraTEEkgUpTa2", label: "GitHub" },
    { icon: Linkedin, url: "https://linkedin.com/in/prateek-gupta", label: "LinkedIn" },
    { icon: SiLeetcode, url: "https://leetcode.com/prateek_gupta245", label: "LeetCode" },
    { icon: Mail, url: "mailto:prateekgupta23090@gmail.com", label: "Email" },
  ];

  const handleClick = (platform: string, url: string) => {
    console.log(`Opening ${platform}: ${url}`);
    window.open(url, '_blank');
  };

  return (
    <footer className="border-t py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Prateek Gupta. All rights reserved.
            </p>

            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <button
                  key={social.label}
                  onClick={() => handleClick(social.label, social.url)}
                  className="p-2 hover-elevate rounded-lg transition-colors"
                  aria-label={social.label}
                  data-testid={`button-footer-${social.label.toLowerCase()}`}
                >
                  <social.icon className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
