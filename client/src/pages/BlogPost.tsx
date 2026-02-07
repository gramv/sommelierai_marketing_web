import { useRoute } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { Link } from "wouter";
import { SEO } from "@/components/SEO";

// Blog post data
const blogPosts = {
  "wine-recommendation-app-guide": {
    title: "Best Wine Recommendation Apps for Liquor Stores in 2025",
    description: "Discover how AI-powered wine recommendation apps are transforming liquor retail with personalized suggestions, increased sales, and enhanced customer experiences.",
    author: "SommelierAI Team",
    date: "November 13, 2025",
    readTime: "8 minutes",
    content: `
The wine and spirits retail landscape is undergoing a dramatic transformation driven by artificial intelligence and mobile technology. Wine recommendation apps have evolved from simple digital catalogs into sophisticated AI-powered advisors that rival the expertise of human sommeliers while offering unprecedented convenience and personalization.

For liquor store owners, these technologies represent both a competitive threat and an enormous opportunity. Online retailers and delivery platforms leverage recommendation algorithms to capture market share, while forward-thinking brick-and-mortar stores are deploying similar technologies to enhance in-store experiences and drive sales growth.

This comprehensive guide explores the current state of wine recommendation technology, examines the leading platforms available to liquor retailers, and provides practical guidance for implementing these systems to maximize business impact.

## The Evolution of Wine Recommendation Technology

Wine recommendation technology has progressed through several distinct generations, each offering increasingly sophisticated capabilities. Understanding this evolution provides context for evaluating current solutions and anticipating future developments.

Early wine recommendation systems relied on simple rule-based logic, asking customers to answer questionnaires about their preferences and then matching responses to predefined wine categories. These systems felt mechanical and inflexible, unable to handle the nuances of individual taste or the complexity of wine characteristics.

The introduction of collaborative filtering marked a significant advancement. These systems analyzed purchase patterns across large customer bases to identify correlations—customers who bought Wine A also tended to buy Wine B. While more sophisticated than rule-based systems, collaborative filtering struggled with the "cold start" problem for new customers and couldn't explain why recommendations were made.

Content-based recommendation engines represented another evolutionary step, analyzing the characteristics of wines themselves—varietal, region, flavor profile, price point—and matching them to customer preferences. These systems provided more transparent recommendations but required extensive wine databases and struggled to capture subjective elements of wine appreciation.

Modern AI-powered recommendation systems combine multiple approaches using machine learning algorithms that continuously improve through experience. These platforms analyze wine characteristics, customer preferences, purchase history, contextual factors like occasion and food pairing, and feedback on previous recommendations to generate increasingly accurate suggestions.

The latest generation of wine recommendation technology incorporates natural language processing and conversational AI, enabling customers to describe what they're looking for in everyday language rather than navigating complex menus or answering rigid questionnaires. These systems engage in dynamic, multi-turn conversations that feel natural and personalized, fundamentally changing how customers discover wines.

## Key Features of Effective Wine Recommendation Apps

Not all wine recommendation apps are created equal. The most effective platforms for liquor retail share several key characteristics that drive both customer satisfaction and business results.

**Conversational interfaces** that allow customers to describe their preferences, occasions, and constraints in natural language create more engaging experiences than traditional menu-driven apps. The ability to say "I need a wine for grilled salmon, around $20" and receive relevant recommendations feels intuitive and effortless compared to navigating through multiple selection screens.

**Multi-turn dialogue capability** enables the system to ask clarifying questions and refine recommendations based on customer responses. Rather than providing a single set of suggestions, these systems engage in back-and-forth conversations that progressively narrow options to find the perfect match. This iterative approach mirrors how human sommeliers work and produces more satisfying results.

**Comprehensive wine databases** with detailed information about varietals, regions, flavor profiles, and food pairings ensure recommendations are accurate and well-explained. Customers want to understand why a wine is being recommended, not just receive a list of names. Rich product information builds confidence and educates customers, increasing their wine knowledge over time.

**Personalization engines** that learn from individual customer preferences and purchase history create increasingly relevant recommendations. The system should remember that a customer prefers dry wines over sweet, or that they're exploring Italian wines, and factor these preferences into future suggestions. This personalization drives loyalty as customers come to trust the app's understanding of their tastes.

**Food pairing intelligence** helps customers select wines for specific meals or occasions. The ability to input what you're cooking and receive wine suggestions that complement those flavors adds practical value that generic wine apps can't provide. This feature is particularly valuable for customers planning dinner parties or special meals.

**Budget awareness** ensures recommendations align with what customers are willing to spend. The system should understand that "affordable" means different things to different customers and provide options across price ranges while respecting stated budget constraints. Pushing expensive wines on budget-conscious customers damages trust and reduces adoption.

**Zero-friction access** through QR codes or web interfaces eliminates the barrier of requiring app downloads. Customers can access recommendations instantly by scanning a code in the store, without creating accounts or installing software. This frictionless approach maximizes usage and ensures the technology enhances rather than complicates the shopping experience.

**Inventory integration** connects recommendations to actual product availability in your store. Nothing frustrates customers more than receiving recommendations for wines you don't carry. Real-time inventory integration ensures suggestions are always actionable, improving customer satisfaction while driving sales of products you actually stock.

## Leading Wine Recommendation Platforms for Retailers

Several platforms have emerged as leaders in the wine recommendation space, each offering distinct approaches and capabilities. Understanding these options helps retailers select solutions aligned with their business needs and customer demographics.

**SommelierAI** represents the cutting edge of conversational wine recommendation technology. This platform uses advanced natural language processing to engage customers in human-like dialogues about their wine preferences and needs. The voice-enabled interface allows customers to simply speak their requirements rather than typing, creating an exceptionally natural experience.

What sets SommelierAI apart is its sophisticated understanding of wine characteristics and its ability to explain recommendations in accessible language. Rather than overwhelming customers with technical jargon, the system translates complex wine attributes into relatable descriptions that help customers make confident choices.

The platform's zero-friction implementation through QR codes means customers can access AI sommelier guidance instantly without app downloads or account creation. This approach has driven adoption rates significantly higher than traditional apps, with stores reporting that 15-20% of customers use the system during shopping visits.

Business results have been impressive, with retailers implementing SommelierAI reporting average sales increases of 25-30% for recommended products. Customer satisfaction scores consistently exceed 98%, and the system has proven particularly effective at introducing customers to higher-margin wines they wouldn't have discovered otherwise.

**Vivino** is perhaps the most well-known consumer wine app, with a massive database of user reviews and ratings. While not specifically designed for retailer implementation, many stores encourage customers to use Vivino to research wines. The app's strength lies in its crowdsourced ratings and extensive wine database, though its recommendations are less personalized than AI-powered alternatives.

**Delectable** offers a social approach to wine discovery, allowing users to share tasting notes and recommendations with friends. The app includes a label scanning feature that provides instant information about wines, making it useful for in-store research. However, like Vivino, it's primarily a consumer tool rather than a retailer-focused platform.

**Hello Vino** provides straightforward food and wine pairing recommendations through a simple interface. While less sophisticated than AI-powered alternatives, its simplicity appeals to wine novices who find more complex systems intimidating. The app is free for consumers, making it an easy recommendation for stores that don't implement proprietary recommendation systems.

**Drync** combines wine discovery with e-commerce, allowing users to purchase wines directly through the app. For retailers, this represents both an opportunity and a threat—the app can drive sales if you're listed as a seller, but it also enables customers to compare prices and potentially purchase elsewhere. The platform's recommendation engine is competent but not as advanced as dedicated AI systems.

## Implementation Strategies for Maximum Impact

Successfully deploying wine recommendation technology requires more than simply purchasing software. Retailers who achieve the best results approach implementation strategically, considering how the technology integrates into overall customer experience and business operations.

**Start with clear objectives** for what you want to achieve with recommendation technology. Are you primarily focused on increasing average transaction value? Improving customer satisfaction? Differentiating from online competitors? Introducing customers to higher-margin wines? Different goals may favor different implementation approaches and success metrics.

**Choose technology that matches your customer demographic** and shopping patterns. A store serving primarily wine enthusiasts might benefit from a sophisticated system with deep wine knowledge, while a store with many casual wine drinkers might prioritize simplicity and accessibility. Understanding your customers ensures you select technology they'll actually use.

**Implement with minimal friction** to maximize adoption. Systems requiring app downloads, account creation, or complex setup processes will see limited usage regardless of their capabilities. QR code-based solutions that provide instant access without prerequisites achieve dramatically higher adoption rates.

**Train staff on the technology** so they can encourage customer usage and provide assistance when needed. Your team should understand how the recommendation system works, what benefits it provides, and how to help customers access it. Staff endorsement significantly increases customer willingness to try new technologies.

**Promote the technology prominently** through in-store signage, shelf talkers, and verbal encouragement from staff. Many customers won't notice or try recommendation systems unless actively encouraged. Clear signage explaining the benefits and simple instructions for access help overcome initial hesitation.

**Measure results rigorously** using metrics like adoption rate, recommended product sales, average transaction value, and customer satisfaction. Establish baseline measurements before implementation so you can quantify the business impact. Share results with your team to build enthusiasm and justify continued investment.

**Iterate based on feedback** from both customers and staff. Pay attention to which features customers use most, where they encounter confusion, and what additional capabilities they request. Continuous improvement based on real-world usage ensures the technology remains valuable over time.

**Integrate with other systems** like your POS and inventory management platforms to ensure recommendations reflect actual product availability and to track the business impact accurately. Siloed systems that don't communicate create operational headaches and limit the value you can extract from the technology.

## The Business Case for Wine Recommendation Technology

Investing in wine recommendation technology requires financial commitment, so understanding the potential return on investment helps justify the expense and prioritize implementation.

**Increased average transaction value** represents the most direct financial benefit. When customers receive personalized recommendations, they're more likely to purchase wines they hadn't initially considered, often at higher price points than they would have selected independently. Retailers implementing sophisticated recommendation systems report average transaction value increases of 15-25%.

**Higher-margin product sales** improve profitability even when total sales volume remains constant. Recommendation systems can be configured to suggest wines with better margins while still meeting customer needs. By introducing customers to lesser-known wines that offer better profitability than heavily advertised brands, retailers improve their bottom line without raising prices.

**Improved customer satisfaction and loyalty** drive repeat visits and word-of-mouth recommendations. Customers who receive helpful guidance and discover wines they love develop stronger relationships with stores that provided that value. This loyalty translates into higher customer lifetime value and reduced customer acquisition costs.

**Competitive differentiation** from online retailers and big-box stores becomes increasingly important as price competition intensifies. Personalized, expert guidance is difficult for e-commerce platforms to replicate and represents a sustainable competitive advantage for physical stores. Customers willing to pay slightly more for superior service and recommendations are often your most valuable customers.

**Operational efficiency** improves when technology handles routine recommendation requests, freeing staff to focus on more complex customer needs and higher-value activities. During busy periods, AI recommendation systems ensure every customer receives guidance even when staff are occupied, preventing lost sales due to insufficient service capacity.

**Staff training and knowledge gaps** are mitigated by recommendation systems that provide consistent, expert-level guidance regardless of individual staff knowledge. Training knowledgeable wine staff is expensive and time-consuming, and turnover creates ongoing challenges. Technology supplements human expertise and ensures baseline service quality even with less experienced staff.

**Data and insights** generated by recommendation systems inform purchasing decisions, inventory management, and marketing strategies. Understanding which wines customers are interested in, what occasions drive purchases, and which recommendations convert most effectively provides valuable business intelligence that improves decision-making across operations.

## Conclusion: The Future of Wine Retail is Intelligent and Personal

Wine recommendation technology has matured from a novelty into a business necessity for liquor retailers competing in an increasingly digital marketplace. The stores that thrive in coming years will be those that successfully blend the personal touch and expertise of traditional retail with the convenience, personalization, and intelligence that technology enables.

The most successful implementations don't view recommendation technology as a replacement for human expertise but rather as an enhancement that makes expert guidance accessible to every customer, regardless of when they shop or how busy your store is. This democratization of wine knowledge benefits customers while driving measurable business results for retailers.

As artificial intelligence continues to advance, recommendation systems will become even more sophisticated, incorporating visual recognition, predictive analytics, and deeper personalization. Retailers who establish these capabilities now position themselves to benefit from future innovations while building customer habits around using technology to enhance their shopping experiences.

The question is no longer whether to implement wine recommendation technology, but which platform to choose and how to deploy it for maximum impact. For most liquor retailers, conversational AI systems like SommelierAI offer the best combination of customer experience, business results, and implementation simplicity.

By embracing these technologies thoughtfully and strategically, you can create shopping experiences that delight customers, differentiate your store from competitors, and drive sustainable business growth in an evolving retail landscape.

---

**Ready to transform your liquor store with AI-powered recommendations?** [Start your free 14-day trial of SommelierAI](/contact) or [explore our features](/features) to see how conversational AI can increase your sales and customer satisfaction.
    `
  },
  "liquor-store-technology-trends": {
    title: "Liquor Store Technology Trends Transforming Retail in 2025",
    description: "Explore the cutting-edge technologies reshaping wine and spirits retail, from conversational AI to advanced analytics and omnichannel platforms.",
    author: "SommelierAI Team",
    date: "November 13, 2025",
    readTime: "9 minutes",
    content: `
The wine and spirits retail industry stands at a pivotal moment of technological transformation. After decades of relatively stable operations, wine and liquor retailers are now embracing digital innovations that fundamentally reshape how they manage inventory, engage customers, and compete in an increasingly complex marketplace.

This comprehensive exploration examines the innovations reshaping the industry in 2025, providing practical insights for retailers considering technology investments.

## The Digital Imperative for Liquor Retailers

The wine and spirits retail sector has historically lagged behind other retail categories in technology adoption. However, several converging forces are now compelling liquor store owners to embrace digital transformation or risk losing market share.

Consumer expectations have fundamentally shifted in the post-pandemic era. Shoppers who became accustomed to seamless e-commerce experiences now expect similar convenience from their local liquor stores. A recent industry survey found that 73% of wine and spirits consumers consider technology-enabled features when choosing where to shop.

The competitive landscape has also intensified dramatically. Online retailers and delivery platforms have captured significant market share by offering convenience and selection that traditional brick-and-mortar stores struggle to match.

## Conversational AI and Intelligent Recommendation Systems

Perhaps no technology trend holds more transformative potential for liquor retailers than conversational artificial intelligence systems that provide personalized product recommendations. These sophisticated platforms use natural language processing and machine learning to engage customers in human-like conversations.

Voice-enabled interfaces represent the cutting edge of this technology. Rather than typing responses on a smartphone screen, customers can simply speak naturally to an AI sommelier, describing what they're looking for in conversational terms.

The business impact has been substantial for early adopters. Retailers implementing these technologies report average sales increases of 25-30% for recommended products, with some categories seeing improvements exceeding 40%.

Implementation has become remarkably straightforward. Leading platforms like SommelierAI require no complex technical integration—store owners simply upload their product catalog, and the AI automatically generates detailed product information, flavor profiles, and pairing suggestions.

## Advanced Point-of-Sale and Inventory Management Systems

Modern point-of-sale systems have evolved far beyond simple cash registers, becoming comprehensive business management platforms that provide real-time insights into sales trends, inventory levels, customer preferences, and operational efficiency.

Integrated inventory management represents one of the most valuable features. These platforms track stock levels in real-time, automatically generating purchase orders when products fall below specified thresholds.

Compliance and age verification features built into specialized liquor store POS systems help retailers navigate complex regulatory requirements. Automatic ID scanning verifies customer age and creates audit trails for compliance reporting.

## Contactless Payment and Digital Wallet Integration

The rapid adoption of contactless payment technologies has fundamentally changed customer expectations around transaction speed and convenience. NFC payment terminals that accept Apple Pay, Google Pay, and contactless credit cards have become standard equipment.

Security benefits extend beyond convenience. Tokenization technology means actual card numbers are never transmitted during transactions, reducing fraud risk.

## E-Commerce and Omnichannel Retail Platforms

The line between physical and digital retail continues to blur as liquor stores implement e-commerce capabilities that complement their brick-and-mortar operations.

Online ordering with in-store pickup has become table stakes for competitive liquor retailers. These systems allow customers to browse inventory, place orders, and schedule pickup times from the convenience of their homes.

## Data Analytics and Business Intelligence Tools

The proliferation of technology systems generates vast amounts of data about sales, inventory, customers, and operations. Retailers who can effectively analyze this data gain significant competitive advantages.

Predictive analytics platforms use historical sales data, seasonal trends, local events, and weather forecasts to project future demand with remarkable accuracy.

## Customer Engagement and Loyalty Technologies

Building lasting customer relationships has always been central to successful liquor retail, but technology now enables engagement strategies that were previously impossible for independent retailers.

Mobile-first loyalty programs that live in customers' smartphones have largely replaced physical punch cards. These digital programs automatically track purchases, apply rewards, and send personalized offers.

## Emerging Technologies and Future Trends

The pace of technological innovation shows no signs of slowing. Augmented reality applications, AI-powered inventory optimization, blockchain for supply chain transparency, and IoT sensors are all emerging technologies poised to further transform liquor retail.

## Implementing Technology: Strategies for Success

Successfully adopting new technologies requires more than simply purchasing software. Start with clear business objectives, prioritize integration and interoperability, invest in staff training, implement incrementally, and measure results rigorously.

## Conclusion

The liquor retail industry's technological transformation is happening now. Retailers who embrace digital innovation position themselves to thrive, while those who cling to traditional methods risk becoming irrelevant.

The key is to start now rather than waiting for the "perfect" moment. Focus on technologies that directly impact customer experience and operational efficiency, like conversational AI recommendation systems, modern POS platforms, and customer engagement tools.

---

**Ready to modernize your liquor store?** [Explore SommelierAI's platform](/features) or [start your free trial](/contact) to see how voice-enabled recommendations can transform your business.
    `
  },
  "how-to-choose-wine-guide": {
    title: "How to Choose Wine: The Complete Beginner's Guide",
    description: "Learn how to confidently select wines you'll love with this comprehensive guide covering wine categories, label reading, food pairing, and developing your personal preferences.",
    author: "SommelierAI Team",
    date: "November 13, 2025",
    readTime: "12 minutes",
    content: `
Walking into a liquor store and facing hundreds of wine bottles can feel overwhelming, especially if you're new to wine. How do you know which bottle will taste good? Which wine pairs best with your dinner plans?

This comprehensive guide demystifies the wine selection process, providing practical strategies that will help you choose wines you'll love.

## Understanding Basic Wine Categories

Before diving into selection strategies, it's helpful to understand the fundamental categories of wine and their general characteristics.

**Red wines** are made from dark-colored grape varieties and range from light and fruity to full-bodied and tannic. Common varieties include Cabernet Sauvignon, Merlot, Pinot Noir, and Syrah.

**White wines** are made from green or yellow grapes and range from crisp and acidic to rich and buttery. Popular varieties include Chardonnay, Sauvignon Blanc, Pinot Grigio, and Riesling.

**Rosé wines** are made from red grapes with limited skin contact, resulting in their characteristic pink color. They're typically light, refreshing, and slightly fruity.

**Sparkling wines** contain carbon dioxide bubbles and range from bone-dry to sweet. Champagne is the most famous, but Prosecco and Cava are also excellent options.

**Dessert wines** are sweet wines typically served after meals, including Port, Sherry, and late-harvest wines.

## Decoding Wine Labels

Wine labels contain valuable information that helps you make informed choices. The producer name, grape variety, region, vintage year, and alcohol content all provide clues about the wine's character.

Understanding these elements helps you predict the wine's general flavor profile and quality level.

## Matching Wine to Food

One of the most common selection scenarios involves choosing wine for a meal. Match weight with weight, consider the sauce more than the protein, use acid to cut through richness, and balance spicy foods with sweet wines.

Regional pairings often work well because wines and foods from the same region evolved together over centuries.

## Choosing Wine for Different Occasions

The occasion significantly influences which wine is appropriate. Casual weeknight dinners call for approachable wines, while special celebrations deserve premium bottles that feel festive.

Dinner parties require crowd-pleasing varieties, romantic dinners benefit from elegant selections, and outdoor events call for refreshing, easy-to-transport wines.

## Understanding Price and Value

The relationship between price and quality in wine is complex. Generally, wines under $10 are mass-produced, while the $10-$20 range offers good quality for everyday drinking.

Wines in the $20-$50 range typically show more complexity and character. Beyond $50, much of the premium reflects scarcity and prestige rather than proportional quality improvements.

## Developing Your Personal Preferences

Wine appreciation is deeply personal. Taste systematically and take notes, try wines from different regions, experiment with different price points, attend wine tastings, and use technology to enhance your journey.

Don't be afraid to ask for help from wine shop staff, and most importantly, trust your own palate above all else.

## Common Wine Selection Mistakes

Avoid judging wine by label design, assuming older is always better, buying based solely on critic scores, overlooking lesser-known regions, serving at incorrect temperatures, and pairing with foods that clash.

## Building a Home Wine Collection

Start with versatile wines that pair with a wide range of foods. Store wine properly in a cool, dark place, rotate your inventory, buy when you find good deals, and keep a wine journal.

## Conclusion

Learning to choose wine confidently is a journey. Every bottle teaches you something about your preferences. Remember that wine is meant to be enjoyed, not intimidated by.

Start by exploring basic categories, learn to read labels, experiment with food pairings, and don't be afraid to ask for help. Technology like SommelierAI can accelerate your education with personalized recommendations.

Most importantly, enjoy the journey. Wine connects us to history, geography, and culture while enhancing our meals and celebrations.

---

**Need help choosing the perfect wine?** [Try SommelierAI's free AI sommelier](/demo) for instant, personalized recommendations.
    `
  }
};

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug || "";
  
  const post = blogPosts[slug as keyof typeof blogPosts];

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Blog Post Not Found</h1>
            <p className="text-muted-foreground mb-8">The blog post you're looking for doesn't exist.</p>
            <Link href="/blog">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Blog
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SEO 
        title={post.title}
        description={post.description}
      />
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-20">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <Link href="/blog">
                <Button variant="ghost" className="mb-8">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Blog
                </Button>
              </Link>
              
              <h1 className="text-4xl md:text-5xl font-bold text-purple-900 mb-6">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{post.readTime} read</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <article className="prose prose-lg max-w-none">
                {post.content.split('\n\n').map((paragraph, index) => {
                  // Handle headings
                  if (paragraph.startsWith('## ')) {
                    return (
                      <h2 key={index} className="text-3xl font-bold text-purple-900 mt-12 mb-6">
                        {paragraph.replace('## ', '')}
                      </h2>
                    );
                  }
                  
                  // Handle bold text in paragraphs
                  if (paragraph.startsWith('**') && paragraph.includes('**')) {
                    const parts = paragraph.split('**');
                    return (
                      <p key={index} className="text-gray-700 leading-relaxed mb-6">
                        {parts.map((part, i) => 
                          i % 2 === 1 ? <strong key={i}>{part}</strong> : part
                        )}
                      </p>
                    );
                  }
                  
                  // Handle horizontal rules
                  if (paragraph.trim() === '---') {
                    return <hr key={index} className="my-12 border-gray-300" />;
                  }
                  
                  // Handle links
                  if (paragraph.includes('[') && paragraph.includes('](')) {
                    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
                    const parts = paragraph.split(linkRegex);
                    return (
                      <p key={index} className="text-gray-700 leading-relaxed mb-6">
                        {parts.map((part, i) => {
                          if (i % 3 === 1) {
                            return <Link key={i} href={parts[i + 1]} className="text-purple-600 hover:text-purple-700 font-semibold">{part}</Link>;
                          } else if (i % 3 === 2) {
                            return null;
                          }
                          return part;
                        })}
                      </p>
                    );
                  }
                  
                  // Regular paragraphs
                  if (paragraph.trim()) {
                    return (
                      <p key={index} className="text-gray-700 leading-relaxed mb-6">
                        {paragraph}
                      </p>
                    );
                  }
                  
                  return null;
                })}
              </article>

              {/* CTA Section */}
              <div className="mt-16 p-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl text-white">
                <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Wine Shopping Experience?</h3>
                <p className="mb-6 text-purple-100">
                  Get personalized wine recommendations powered by AI. Book a demo to see it in action.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/contact">
                    <Button size="lg" variant="secondary">
                      Book Demo
                    </Button>
                  </Link>
                  <Link href="/features">
                    <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
