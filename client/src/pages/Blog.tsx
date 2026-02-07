import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Blog() {
  const blogPosts = [
    {
      title: "Best Wine Recommendation Apps for Liquor Stores in 2025",
      excerpt: "Discover how AI-powered wine recommendation apps are transforming liquor retail with personalized suggestions, increased sales, and enhanced customer experiences.",
      category: "Technology",
      date: "Nov 13, 2025",
      readTime: "8 min read",
      slug: "wine-recommendation-app-guide",
    },
    {
      title: "Liquor Store Technology Trends Transforming Retail in 2025",
      excerpt: "Explore the cutting-edge technologies reshaping wine and spirits retail, from conversational AI to advanced analytics and omnichannel platforms.",
      category: "Industry Trends",
      date: "Nov 13, 2025",
      readTime: "9 min read",
      slug: "liquor-store-technology-trends",
    },
    {
      title: "How to Choose Wine: The Complete Beginner's Guide",
      excerpt: "Learn how to confidently select wines you'll love with this comprehensive guide covering wine categories, label reading, food pairing, and developing your personal preferences.",
      category: "Wine Education",
      date: "Nov 13, 2025",
      readTime: "12 min read",
      slug: "how-to-choose-wine-guide",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-12 lg:pt-32 lg:pb-16 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <div className="container text-center">
          <Badge className="mb-4">Blog</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Insights & Updates from{" "}
            <span className="text-primary">
              SommelierAI
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay updated with the latest trends, tips, and news in AI-powered retail
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="aspect-video bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 relative overflow-hidden">
                    <Badge className="absolute top-4 left-4">{post.category}</Badge>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-semibold mb-2 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <a href={`/blog/${post.slug}`} className="inline-flex items-center text-purple-600 hover:text-purple-700 font-medium">
                      Read More
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Coming Soon Message */}
          <div className="text-center mt-12">
            <p className="text-muted-foreground">
              More articles coming soon! Subscribe to our newsletter to stay updated.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
