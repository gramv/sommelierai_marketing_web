import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { FileText } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function Terms() {
  const contentAnimation = useScrollAnimation({ threshold: 0.1 });

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO
        title="Terms of Service | SommelierAI"
        description="SommelierAI terms of service. Understand your rights and responsibilities when using our AI services."
      />
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-8 lg:pt-32 lg:pb-12 bg-muted/30">
        <div className="container text-center max-w-3xl">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <FileText className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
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
              By using SommelierAI, you agree to these terms. Please read them carefully.
            </p>

            <h2>1. Service Description</h2>
            <p>SommelierAI provides AI-powered services for liquor stores and restaurants, including:</p>
            <ul>
              <li>Phone ordering AI</li>
              <li>In-store AI sommelier (voice and chat)</li>
              <li>Restaurant phone AI for reservations and takeout</li>
              <li>Table ordering AI (AI Waitress)</li>
              <li>Kitchen display system</li>
            </ul>
            <p>Both products are currently in <strong>beta</strong>. Features may change as we continue development.</p>

            <h2>2. Beta Program</h2>
            <p>During the beta period:</p>
            <ul>
              <li>Services are provided "as-is" and may have bugs or limitations</li>
              <li>We may make changes to features or pricing with reasonable notice</li>
              <li>You agree to provide feedback to help improve the service</li>
              <li>You understand that uptime guarantees are not provided during beta</li>
            </ul>

            <h2>3. Account Requirements</h2>
            <p>To use our services, you must:</p>
            <ul>
              <li>Be a legitimate business (liquor store or restaurant)</li>
              <li>Provide accurate account information</li>
              <li>Keep your login credentials secure</li>
              <li>Be at least 18 years old (or the legal age to operate your business)</li>
            </ul>

            <h2>4. Your Data</h2>
            <p><strong>You own your data.</strong> Your inventory, menu, and customer information remain yours. We may use anonymized data to improve our AI, but we will never sell your data to third parties.</p>
            <p>You are responsible for:</p>
            <ul>
              <li>Keeping your inventory/menu data accurate and up-to-date</li>
              <li>Complying with data protection laws in your jurisdiction</li>
              <li>Obtaining any necessary consent from your customers</li>
            </ul>

            <h2>5. Acceptable Use</h2>
            <p>You agree NOT to:</p>
            <ul>
              <li>Use the service for any illegal purpose</li>
              <li>Attempt to reverse-engineer or copy our AI technology</li>
              <li>Resell or redistribute our services without permission</li>
              <li>Upload harmful, offensive, or misleading content</li>
              <li>Interfere with the service's operation or other users</li>
            </ul>

            <h2>6. Billing and Payment</h2>
            <ul>
              <li>Billing is month-to-month with no long-term contracts</li>
              <li>Payment is due at the beginning of each billing period</li>
              <li>We accept major credit cards and ACH payments</li>
              <li>You can cancel at any time; service continues until the end of your billing period</li>
              <li>Refunds are handled on a case-by-case basis</li>
            </ul>

            <h2>7. AI Limitations</h2>
            <p>Please understand that our AI:</p>
            <ul>
              <li>May occasionally make mistakes or misunderstand requests</li>
              <li>Cannot replace human judgment for complex situations</li>
              <li>Relies on the accuracy of the data you provide (inventory, menu, prices)</li>
              <li>Is not a substitute for proper business practices and compliance</li>
            </ul>
            <p>You remain responsible for verifying orders, handling disputes, and ensuring regulatory compliance for your business.</p>

            <h2>8. Liability Limitations</h2>
            <p>To the maximum extent permitted by law:</p>
            <ul>
              <li>We are not liable for indirect, incidental, or consequential damages</li>
              <li>Our total liability is limited to the amount you paid us in the past 12 months</li>
              <li>We do not guarantee that the service will be error-free or uninterrupted</li>
            </ul>

            <h2>9. Service Changes</h2>
            <p>We may:</p>
            <ul>
              <li>Update features and functionality (especially during beta)</li>
              <li>Change pricing with 30 days notice</li>
              <li>Discontinue services with 60 days notice</li>
            </ul>

            <h2>10. Termination</h2>
            <p>You can cancel your account at any time. We may suspend or terminate your account if you:</p>
            <ul>
              <li>Violate these terms</li>
              <li>Fail to pay for services</li>
              <li>Use the service in a way that harms us or other users</li>
            </ul>

            <h2>11. Intellectual Property</h2>
            <p>SommelierAI and its AI technology are our intellectual property. You retain ownership of your business data. You grant us a license to use your data to provide the service and improve our AI (using anonymized data).</p>

            <h2>12. Disputes</h2>
            <p>We prefer to resolve disputes informally. If we can't, disputes will be resolved through binding arbitration in accordance with the rules of the American Arbitration Association.</p>

            <h2>13. Changes to Terms</h2>
            <p>We may update these terms. We'll notify you of significant changes via email. Continued use after changes means you accept the new terms.</p>

            <h2>14. Contact</h2>
            <p>Questions about these terms? Contact us at:</p>
            <ul>
              <li>Email: legal@sommelierai.com</li>
              <li>Address: [Business Address]</li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
