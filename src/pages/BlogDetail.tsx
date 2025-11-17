import { useParams, Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowLeft } from "lucide-react";

const mockBlogs = [
  {
    id: "1",
    title: "WhatsApp-Based Research: The Future of User Studies",
    author: "Dr. Sarah Chen",
    date: "2024-03-15",
    excerpt: "Discover how WhatsApp is revolutionizing user research with higher response rates and more authentic participant engagement.",
    imageUrl: "/placeholder.svg",
    content: `
      <p>WhatsApp has emerged as a powerful platform for conducting user research, fundamentally changing how we engage with participants. With over 2 billion users worldwide, it offers unprecedented reach and engagement rates.</p>
      
      <h2>Why WhatsApp Works</h2>
      <p>The platform's ubiquity and ease of use make it ideal for research. Participants are already comfortable with the interface, reducing barriers to participation and increasing response rates significantly.</p>
      
      <h2>Key Benefits</h2>
      <ul>
        <li>85%+ response rates compared to 15-20% with email</li>
        <li>Real-time engagement and natural conversation flow</li>
        <li>Reduced participant dropout rates</li>
        <li>More authentic, contextual responses</li>
      </ul>
      
      <h2>Implementation Best Practices</h2>
      <p>To maximize the effectiveness of WhatsApp-based research, consider timing, message length, and participant consent carefully. Always prioritize user privacy and data security.</p>
    `,
  },
  {
    id: "2",
    title: "Maximizing Response Rates in Mobile Research",
    author: "James Martinez",
    date: "2024-03-10",
    excerpt: "Learn proven strategies to boost participant engagement and improve data quality in mobile-first research studies.",
    imageUrl: "/placeholder.svg",
    content: `
      <p>Mobile research presents unique opportunities and challenges. Understanding how to optimize for mobile engagement is crucial for research success.</p>
      
      <h2>Mobile-First Design Principles</h2>
      <p>Design surveys and interactions specifically for mobile screens. Keep questions concise, use conversational language, and leverage platform-native features.</p>
      
      <h2>Timing and Context</h2>
      <p>Send notifications when participants are most likely to be available. Respect time zones and daily routines to maximize engagement.</p>
    `,
  },
  {
    id: "3",
    title: "Ethics in Conversational Research",
    author: "Prof. Emily Watson",
    date: "2024-03-05",
    excerpt: "Understanding privacy, consent, and ethical considerations when conducting research through messaging platforms.",
    imageUrl: "/placeholder.svg",
    content: `
      <p>Ethical considerations are paramount in conversational research. This article explores key principles for maintaining participant trust and data integrity.</p>
      
      <h2>Informed Consent</h2>
      <p>Ensure participants fully understand how their data will be used. Provide clear, accessible consent forms and allow easy withdrawal at any time.</p>
      
      <h2>Data Privacy</h2>
      <p>Implement robust encryption and data protection measures. Be transparent about data storage and usage policies.</p>
    `,
  },
  {
    id: "4",
    title: "Case Study: 85% Response Rate Achievement",
    author: "Michael Brown",
    date: "2024-02-28",
    excerpt: "How one research team achieved unprecedented response rates using WhatsApp-based methodology.",
    imageUrl: "/placeholder.svg",
    content: `
      <p>This case study examines how a research team achieved an 85% response rate by switching from email to WhatsApp-based surveys.</p>
      
      <h2>The Challenge</h2>
      <p>Traditional email surveys yielded only 18% response rates, making it difficult to gather sufficient data for meaningful analysis.</p>
      
      <h2>The Solution</h2>
      <p>By implementing a WhatsApp-based conversational approach, the team created a more engaging participant experience.</p>
    `,
  },
  {
    id: "5",
    title: "Designing Effective Chatbot Surveys",
    author: "Lisa Anderson",
    date: "2024-02-20",
    excerpt: "Best practices for creating conversational surveys that participants actually want to complete.",
    imageUrl: "/placeholder.svg",
    content: `
      <p>Chatbot surveys represent a new paradigm in data collection. Learn how to design conversational flows that feel natural and engaging.</p>
      
      <h2>Conversational Design</h2>
      <p>Use natural language, ask one question at a time, and provide clear navigation options. Make the experience feel like a conversation, not an interrogation.</p>
    `,
  },
  {
    id: "6",
    title: "AI-Powered Research Analysis",
    author: "Dr. Robert Kim",
    date: "2024-02-15",
    excerpt: "Leveraging artificial intelligence to extract deeper insights from conversational research data.",
    imageUrl: "/placeholder.svg",
    content: `
      <p>AI is transforming how we analyze qualitative research data, enabling pattern recognition and insight extraction at unprecedented scale.</p>
      
      <h2>Sentiment Analysis</h2>
      <p>Modern AI can detect subtle emotional cues and sentiment patterns in conversational data, providing deeper understanding of participant responses.</p>
    `,
  },
  {
    id: "7",
    title: "Multi-Language Research at Scale",
    author: "Sofia Garcia",
    date: "2024-02-10",
    excerpt: "Conducting global research studies with real-time translation and cultural adaptation.",
    imageUrl: "/placeholder.svg",
    content: `
      <p>Global research requires careful attention to language and cultural nuances. Learn how to conduct studies across multiple markets effectively.</p>
      
      <h2>Translation Best Practices</h2>
      <p>Use professional translators who understand both language and cultural context. Test surveys with native speakers before full deployment.</p>
    `,
  },
];

const BlogDetail = () => {
  const { id } = useParams();
  const blog = mockBlogs.find((b) => b.id === id);

  if (!blog) {
    return (
      <div className="min-h-screen" style={{ fontFamily: 'Roboto, sans-serif' }}>
        <Navigation />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Blog Not Found</h1>
            <p className="text-muted-foreground mb-8">The blog post you're looking for doesn't exist.</p>
            <Link to="/blogs">
              <Button>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Blogs
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ fontFamily: 'Roboto, sans-serif' }}>
      <Navigation />
      <main className="pt-24 pb-16">
        <article className="container mx-auto px-4 max-w-4xl">
          <Link to="/blogs" className="inline-flex items-center text-primary hover:underline mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blogs
          </Link>

          <header className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{blog.title}</h1>
            <div className="flex items-center gap-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span>{blog.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{new Date(blog.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
            </div>
          </header>

          <div className="aspect-video overflow-hidden rounded-lg mb-8">
            <img
              src={blog.imageUrl}
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div 
            className="prose prose-lg max-w-none text-foreground
              prose-headings:text-foreground prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-8 prose-h2:mb-4
              prose-p:text-muted-foreground prose-p:mb-4 prose-p:leading-relaxed
              prose-ul:text-muted-foreground prose-ul:mb-4
              prose-li:mb-2"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default BlogDetail;
