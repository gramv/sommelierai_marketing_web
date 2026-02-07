import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function Cookies() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      <section className="pt-24 pb-12 lg:pt-32 lg:pb-16 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <div className="container text-center">
          <Badge className="mb-4">Legal</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Cookie <span className="text-primary">Policy</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Last updated: January 9, 2025
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2>What Are Cookies</h2>
            <p>
              Cookies are small text files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners to make their websites work more efficiently and to provide reporting information. Cookies set by the website owner (in this case, SommelierAI) are called "first-party cookies." Cookies set by parties other than the website owner are called "third-party cookies."
            </p>

            <h2>How We Use Cookies</h2>
            <p>
              We use cookies and similar tracking technologies to track activity on our website and to enhance your experience. Cookies help us understand how you use our website, remember your preferences, and provide you with a more personalized experience.
            </p>

            <h2>Types of Cookies We Use</h2>

            <Card className="my-6">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Essential Cookies</h3>
                <p className="text-muted-foreground mb-2">
                  <strong>Purpose:</strong> These cookies are strictly necessary for the website to function and cannot be switched off in our systems.
                </p>
                <p className="text-muted-foreground mb-2">
                  <strong>Examples:</strong> Authentication cookies, security cookies, session management
                </p>
                <p className="text-muted-foreground">
                  <strong>Duration:</strong> Session or up to 30 days
                </p>
              </CardContent>
            </Card>

            <Card className="my-6">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Analytics Cookies</h3>
                <p className="text-muted-foreground mb-2">
                  <strong>Purpose:</strong> These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.
                </p>
                <p className="text-muted-foreground mb-2">
                  <strong>Examples:</strong> Page views, time spent on pages, navigation patterns, referral sources
                </p>
                <p className="text-muted-foreground">
                  <strong>Duration:</strong> Up to 2 years
                </p>
              </CardContent>
            </Card>

            <Card className="my-6">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Functional Cookies</h3>
                <p className="text-muted-foreground mb-2">
                  <strong>Purpose:</strong> These cookies enable enhanced functionality and personalization, such as remembering your preferences and settings.
                </p>
                <p className="text-muted-foreground mb-2">
                  <strong>Examples:</strong> Language preferences, region selection, user interface customization
                </p>
                <p className="text-muted-foreground">
                  <strong>Duration:</strong> Up to 1 year
                </p>
              </CardContent>
            </Card>

            <Card className="my-6">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Marketing Cookies</h3>
                <p className="text-muted-foreground mb-2">
                  <strong>Purpose:</strong> These cookies track your online activity to help us deliver more relevant advertising and measure the effectiveness of our marketing campaigns.
                </p>
                <p className="text-muted-foreground mb-2">
                  <strong>Examples:</strong> Ad targeting, conversion tracking, retargeting
                </p>
                <p className="text-muted-foreground">
                  <strong>Duration:</strong> Up to 1 year
                </p>
              </CardContent>
            </Card>

            <h2>Third-Party Cookies</h2>
            <p>
              In addition to our own cookies, we may use third-party cookies to report website usage statistics and deliver advertisements. These third parties may include:
            </p>
            <ul>
              <li><strong>Stripe:</strong> Payment processing and fraud prevention</li>
              <li><strong>Analytics providers:</strong> Website traffic analysis and user behavior tracking</li>
            </ul>
            <p>
              These third parties have their own privacy policies and cookie policies, which govern their use of your information.
            </p>

            <h2>How to Control Cookies</h2>
            <p>
              You have the right to decide whether to accept or reject cookies. You can exercise your cookie preferences by adjusting your browser settings. Most web browsers automatically accept cookies, but you can usually modify your browser settings to decline cookies if you prefer.
            </p>

            <h3>Browser Settings</h3>
            <p>
              You can control and manage cookies through your browser settings. Here are links to cookie management instructions for popular browsers:
            </p>
            <ul>
              <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Chrome</a></li>
              <li><a href="https://support.mozilla.org/en-US/kb/enable-and-disable-cookies-website-preferences" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Mozilla Firefox</a></li>
              <li><a href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Safari</a></li>
              <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Microsoft Edge</a></li>
            </ul>
            <p>
              Please note that if you choose to block or delete cookies, some features of our website may not function properly, and your user experience may be affected.
            </p>

            <h3>Opt-Out Tools</h3>
            <p>
              You can also opt out of interest-based advertising by visiting the following websites:
            </p>
            <ul>
              <li><a href="http://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Digital Advertising Alliance (DAA)</a></li>
              <li><a href="http://www.networkadvertising.org/choices/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Network Advertising Initiative (NAI)</a></li>
              <li><a href="http://www.youronlinechoices.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">European Interactive Digital Advertising Alliance (EDAA)</a></li>
            </ul>

            <h2>Do Not Track Signals</h2>
            <p>
              Some web browsers have a "Do Not Track" (DNT) feature that signals to websites that you do not want to have your online activity tracked. Currently, there is no industry standard for how to respond to DNT signals. At this time, our website does not respond to DNT signals, but we will continue to monitor developments in this area.
            </p>

            <h2>Changes to This Cookie Policy</h2>
            <p>
              We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by posting the updated Cookie Policy on this page and updating the "Last updated" date. We encourage you to review this Cookie Policy periodically to stay informed about our use of cookies.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have any questions about our use of cookies or this Cookie Policy, please contact us at:
            </p>
            <p>
              <strong>SommelierAI</strong><br />
              Email: <a href="mailto:support@sommelierai.com" className="text-primary hover:underline">support@sommelierai.com</a><br />
              State of Operation: New Jersey, United States
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
