import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Github, Linkedin, Mail, Code2, Copy, Check } from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    url: "https://github.com/PraTEEkgUpTa2",
    username: "PraTEEkgUpTa2",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "https://linkedin.com/in/prateek-gupta",
    username: "Prateek Gupta",
  },
  {
    name: "LeetCode",
    icon: SiLeetcode,
    url: "https://leetcode.com/prateek_gupta245",
    username: "prateek_gupta245",
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const email = "prateekgupta23090@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    toast({
      title: "Email copied!",
      description: "Email address has been copied to clipboard",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSocialClick = (platform: string, url: string) => {
    console.log(`Opening ${platform}: ${url}`);
    window.open(url, '_blank');
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-muted/30 relative overflow-hidden">
      {/* Subtle dot pattern */}
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(circle_at_1px_1px,_hsl(var(--foreground))_1px,_transparent_0)] [background-size:24px_24px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-4xl md:text-5xl font-semibold font-serif">Get In Touch</h2>
            <p className="text-lg text-muted-foreground">
              Let's connect and discuss opportunities
            </p>
          </div>

          <Card className="p-8 space-y-8">
            {/* Email */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span>Email Address</span>
              </div>
              <div className="flex items-center gap-3">
                <code className="flex-1 text-lg font-mono bg-muted px-4 py-3 rounded-lg" data-testid="text-email">
                  {email}
                </code>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={copyEmail}
                  data-testid="button-copy-email"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-4 pt-6 border-t">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Code2 className="w-4 h-4" />
                <span>Connect on Social Platforms</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {socialLinks.map((social) => (
                  <Button
                    key={social.name}
                    variant="outline"
                    className="justify-start gap-3 h-auto py-4"
                    onClick={() => handleSocialClick(social.name, social.url)}
                    data-testid={`button-social-${social.name.toLowerCase()}`}
                  >
                    <social.icon className="w-5 h-5" />
                    <div className="text-left">
                      <div className="font-medium">{social.name}</div>
                      <div className="text-xs text-muted-foreground">{social.username}</div>
                    </div>
                  </Button>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
