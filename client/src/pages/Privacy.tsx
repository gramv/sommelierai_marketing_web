import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { Shield } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function Privacy() {
  const contentAnimation = useScrollAnimation({ threshold: 0.1 });

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO
        title="Privacy Policy | SommelierAI"
        description="SommelierAI privacy policy. Learn how we collect, use, and protect your information."
      />
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-8 lg:pt-32 lg:pb-12 bg-muted/30">
        <div className="container text-center max-w-3xl">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground">
            Last updated: December 2024
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 lg:py-16" ref={contentAnimation.ref}>
        <div
          className={`container max-w-3xl transition-all duration-700 ${
            contentAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-muted-foreground mb-8">
              At SommelierAI, we take your privacy seriously. This policy explains how we collect, use, and protect your information.
            </p>

            <h2>1. Information We Collect</h2>
            <h3>Information You Provide</h3>
            <ul>
              <li><strong>Account information:</strong> Name, email, phone number, business name</li>
              <li><strong>Business data:</strong> Your inventory or menu information</li>
              <li><strong>Communications:</strong> Messages you send us through our contact forms</li>
            </ul>

            <h3>Information Collected Automatically</h3>
            <ul>
              <li><strong>Usage data:</strong> How you interact with our services</li>
              <li><strong>Device information:</strong> Browser type, operating system, IP address</li>
              <li><strong>AI interaction data:</strong> Conversations between your customers and our AI (to improve service quality)</li>
            </ul>

            <h2>2. How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul>
              <li>Provide and improve our AI services</li>
              <li>Process orders and transactions for your business</li>
              <li>Communicate with you about your account and our services</li>
              <li>Train and improve our AI models (using anonymized data)</li>
              <li>Ensure security and prevent fraud</li>
            </ul>

            <h2>3. Data Sharing</h2>
            <p>We do NOT sell your personal information. We may share data with:</p>
            <ul>
              <li><strong>Service providers:</strong> Companies that help us operate (hosting, payment processing)</li>
              <li><strong>AI providers:</strong> We use third-party AI services to power our features (data is processed securely)</li>
              <li><strong>Legal requirements:</strong> When required by law or to protect our rights</li>
            </ul>

            <h2>4. Your Customer's Data</h2>
            <p>When your customers interact with our AI:</p>
            <ul>
              <li>Their conversation data is used to complete their request</li>
              <li>Order information is shared with you (the business owner)</li>
              <li>We may use anonymized conversation data to improve our AI</li>
              <li>We do not share customer information with third parties for marketing</li>
            </ul>

            <h2>5. Data Security</h2>
            <p>We protect your data with:</p>
            <ul>
              <li>Encryption in transit and at rest</li>
              <li>Secure cloud infrastructure</li>
              <li>Regular security audits</li>
              <li>Limited employee access to personal data</li>
            </ul>

            <h2>6. Data Retention</h2>
            <p>We keep your data for as long as you maintain an active account. When you cancel:</p>
            <ul>
              <li>Account data is deleted within 30 days</li>
              <li>Anonymized usage data may be retained for analytics</li>
              <li>You can request immediate deletion by contacting us</li>
            </ul>

            <h2>7. Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access your personal data</li>
              <li>Correct inaccurate data</li>
              <li>Delete your data</li>
              <li>Export your data</li>
              <li>Opt out of marketing communications</li>
            </ul>

            <h2>8. Cookies</h2>
            <p>We use cookies for:</p>
            <ul>
              <li>Essential site functionality</li>
              <li>Analytics (to understand how our site is used)</li>
              <li>Remembering your preferences</li>
            </ul>
            <p>You can disable cookies in your browser settings.</p>

            <h2>9. Children's Privacy</h2>
            <p>Our services are for businesses and are not directed at children under 13. We do not knowingly collect information from children.</p>

            <h2>10. Changes to This Policy</h2>
            <p>We may update this policy from time to time. We'll notify you of significant changes via email or through our service.</p>

            <h2>11. Contact Us</h2>
            <p>Questions about privacy? Contact us at:</p>
            <ul>
              <li>Email: privacy@sommelierai.com</li>
              <li>Address: [Business Address]</li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
