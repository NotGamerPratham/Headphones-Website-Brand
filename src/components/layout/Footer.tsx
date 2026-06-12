"use client";
import { motion } from "framer-motion";
import { Twitter, Instagram, Youtube, Github, ArrowUpRight, Mail, Heart, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";

const footerLinks = {
  products: [
    { label: "Elite Pro", href: "#" },
    { label: "Elite Air", href: "#" },
    { label: "Elite Compact", href: "#" },
    { label: "Accessories", href: "#" },
    { label: "Compare", href: "#compare" },
  ],
  support: [
    { label: "Downloads", href: "#" },
    { label: "Warranty", href: "#" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#" },
    { label: "Returns", href: "#" },
  ],
  company: [
    { label: "About", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Sustainability", href: "#" },
    { label: "Privacy", href: "#" },
  ],
};

const socials = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "Youtube" },
  { icon: Github, href: "#", label: "Github" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    setSubscribed(true);
    setEmail("");
    toast.success("You're subscribed! Welcome to the Sonic community.");
  };

  return (
    <footer className="relative border-t border-white/5 bg-black">
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-white/1 to-transparent pointer-events-none" />

      <div className="section-padding pt-20 pb-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
            <div className="lg:col-span-2">
              <motion.a
                href="#"
                className="inline-block text-2xl font-bold tracking-[0.25em] text-white mb-6"
                whileHover={{ scale: 1.02 }}
              >
                SONIC
              </motion.a>
              <p className="text-white/30 text-sm leading-relaxed max-w-sm mb-8">
                Redefining personal audio through innovative engineering, premium materials, and an
                uncompromising commitment to sound purity.
              </p>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/30 hover:text-white hover:border-white/30 transition-all"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={s.label}
                  >
                    <s.icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </div>

            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-white/40 mb-6">
                  {title}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <motion.a
                        href={link.href}
                        className="text-sm text-white/40 hover:text-white transition-colors inline-flex items-center gap-1 group"
                        whileHover={{ x: 4 }}
                      >
                        {link.label}
                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-white/5 pt-10 pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div>
                <h4 className="text-sm font-medium text-white mb-2">Stay in the loop</h4>
                <p className="text-xs text-white/30 mb-4">
                  Get early access to new products, limited editions, and behind-the-scenes stories.
                </p>
                <form onSubmit={handleSubscribe} className="flex gap-3 max-w-sm">
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-10 text-xs"
                    disabled={subscribed}
                    required
                  />
                  <Button
                    variant="primary"
                    size="sm"
                    className="shrink-0"
                    disabled={subscribed}
                    type="submit"
                  >
                    {subscribed ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Mail className="w-3.5 h-3.5 mr-2" />
                    )}
                    {subscribed ? "Subscribed" : "Subscribe"}
                  </Button>
                </form>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/20">
            <p className="flex items-center gap-1">
              &copy; {new Date().getFullYear()} Sonic Audio. Made with <Heart className="w-3 h-3 text-red-400/60" /> for music lovers.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white/40 transition-colors">Privacy</a>
              <a href="#" className="hover:text-white/40 transition-colors">Terms</a>
              <a href="#" className="hover:text-white/40 transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
