import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, Wine, UtensilsCrossed, ArrowRight, Sparkles } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Handle scroll for header background change
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProductsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const products = [
    {
      name: "Liquor Store AI",
      href: "/liquor-store",
      icon: Wine,
      description: "Phone ordering + In-store sommelier",
    },
    {
      name: "Restaurant AI",
      href: "/restaurant",
      icon: UtensilsCrossed,
      description: "Phone, table ordering, kitchen display",
    },
  ];

  const navigation = [
    { name: "Features", href: "/features" },
    { name: "Pricing", href: "/pricing" },
    { name: "Demo", href: "/demo" },
    { name: "About", href: "/about" },
    { name: "FAQ", href: "/faq" },
  ];

  const isProductPage = location.startsWith("/liquor-store") || location.startsWith("/restaurant");
  const isNavItemActive = (href: string) => {
    if (href === "/demo") return location.startsWith("/demo");
    if (href === "/pricing") return location === "/pricing" || location.endsWith("/pricing");
    return location === href;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-background/60 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <nav className="container flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 group">
          <img
            src="/logo-new.png"
            alt="SommelierAI Logo"
            className="w-10 h-10 group-hover:scale-105 transition-transform duration-300"
          />
          <span className="font-semibold text-xl text-foreground group-hover:text-primary transition-colors" style={{ fontFamily: "'Fraunces', serif" }}>
            SommelierAI
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8">
          {/* Products Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setProductsOpen(!productsOpen)}
              className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary ${
                isProductPage ? "text-primary" : "text-muted-foreground"
              }`}
            >
              Products
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  productsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu */}
            <div
              className={`absolute top-full left-0 mt-2 w-80 bg-card border border-border rounded-xl shadow-xl py-3 z-50 transition-all duration-300 origin-top ${
                productsOpen
                  ? "opacity-100 scale-100 translate-y-0"
                  : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
              }`}
            >
              {products.map((product, index) => {
                const Icon = product.icon;
                return (
                  <Link
                    key={product.name}
                    href={product.href}
                    className="flex items-start gap-3 px-4 py-3 mx-2 rounded-lg hover:bg-muted transition-all duration-200 group"
                    onClick={() => setProductsOpen(false)}
                    style={{
                      transitionDelay: productsOpen ? `${index * 50}ms` : "0ms",
                    }}
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                        {product.name}
                        <span className="beta-badge text-[10px] py-0.5 px-2">Beta</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {product.description}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`text-sm font-medium transition-all duration-200 hover:text-primary relative group ${
                isNavItemActive(item.href) ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {item.name}
              <span
                className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${
                  isNavItemActive(item.href) ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          <Button className="group shadow-md" asChild>
            <Link href="/contact">
              Book Demo
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-main-menu"
        >
          <div className="relative w-6 h-6">
            <Menu
              className={`w-6 h-6 absolute transition-all duration-300 ${
                mobileMenuOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"
              }`}
            />
            <X
              className={`w-6 h-6 absolute transition-all duration-300 ${
                mobileMenuOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-main-menu"
        className={`lg:hidden border-t border-border bg-background/95 backdrop-blur-md transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="container py-4 space-y-3">
          {/* Products Section */}
          <div className="space-y-2">
            <div
              className={`text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 transition-all duration-300 ${
                mobileMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
              }`}
              style={{ transitionDelay: mobileMenuOpen ? "100ms" : "0ms" }}
            >
              Products
            </div>
            {products.map((product, index) => {
              const Icon = product.icon;
              return (
                <Link
                  key={product.name}
                  href={product.href}
                  className={`flex items-center gap-3 py-2 px-2 rounded-lg hover:bg-muted transition-all duration-300 ${
                    mobileMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                  }`}
                  style={{
                    transitionDelay: mobileMenuOpen ? `${150 + index * 50}ms` : "0ms",
                  }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground text-sm flex items-center gap-2">
                      {product.name}
                      <span className="beta-badge text-[10px] py-0.5 px-2">Beta</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {product.description}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div
            className={`border-t border-border my-2 transition-all duration-300 ${
              mobileMenuOpen ? "opacity-100" : "opacity-0"
            }`}
            style={{ transitionDelay: mobileMenuOpen ? "250ms" : "0ms" }}
          />

          {navigation.map((item, index) => (
            <Link
              key={item.name}
              href={item.href}
              className={`block py-2 px-2 text-base font-medium transition-all duration-300 hover:text-primary hover:bg-muted rounded-lg ${
                isNavItemActive(item.href) ? "text-primary" : "text-muted-foreground"
              } ${
                mobileMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
              }`}
              style={{
                transitionDelay: mobileMenuOpen ? `${300 + index * 50}ms` : "0ms",
              }}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}

          <div
            className={`pt-4 transition-all duration-300 ${
              mobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: mobileMenuOpen ? "400ms" : "0ms" }}
          >
            <Button className="w-full group" asChild>
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                Book Demo
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
