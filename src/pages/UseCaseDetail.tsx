import { useParams, Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Church, Building2, School, Calendar, Briefcase, ShoppingBag, CheckCircle2 } from "lucide-react";

const useCaseData = {
  churches: {
    title: "Churches",
    Icon: Church,
    description: "Transform your church community engagement with our WhatsApp-based platform.",
    overview: "Churches face unique challenges in maintaining consistent communication with their congregation. Our platform provides a modern, accessible way to keep your community connected and engaged through the messaging app they already use daily.",
    benefits: [
      "Send daily devotionals and inspirational messages directly to members",
      "Organize and manage community events with automated reminders",
      "Collect prayer requests and provide pastoral care efficiently",
      "Share sermon notes and Bible study materials instantly",
      "Conduct surveys for event planning and feedback",
      "Create prayer groups and facilitate small group discussions",
    ],
    keyFeatures: [
      { title: "Automated Devotionals", description: "Schedule daily or weekly devotional messages to inspire your congregation" },
      { title: "Event Management", description: "Manage RSVPs, send reminders, and share event details effortlessly" },
      { title: "Prayer Requests", description: "Collect and organize prayer requests from your community" },
      { title: "Broadcast Messages", description: "Send announcements and updates to your entire congregation instantly" },
    ],
  },
  "small-businesses": {
    title: "Small Businesses",
    Icon: Building2,
    description: "Elevate your customer service and sales with intelligent WhatsApp automation.",
    overview: "Small businesses need to compete with larger enterprises while managing limited resources. Our WhatsApp-based chatbot gives you enterprise-level customer service capabilities at a fraction of the cost.",
    benefits: [
      "Provide 24/7 customer support without hiring additional staff",
      "Schedule appointments automatically and send reminders",
      "Share promotional offers and product updates directly",
      "Answer frequently asked questions instantly",
      "Process orders and payment confirmations efficiently",
      "Build stronger customer relationships through personalized communication",
    ],
    keyFeatures: [
      { title: "Instant Responses", description: "Answer customer queries immediately with AI-powered responses" },
      { title: "Appointment Booking", description: "Let customers schedule appointments without phone calls" },
      { title: "Order Tracking", description: "Keep customers updated on their order status automatically" },
      { title: "Promotional Campaigns", description: "Send targeted offers and promotions to your customer base" },
    ],
  },
  schools: {
    title: "Schools",
    Icon: School,
    description: "Streamline parent-school communication and improve student outcomes.",
    overview: "Schools need efficient ways to communicate with parents while ensuring important information doesn't get lost in email. WhatsApp provides the perfect platform for real-time, reliable communication that parents actually read.",
    benefits: [
      "Send homework assignments and reminders directly to parents",
      "Share important announcements and schedule changes instantly",
      "Conduct quick surveys for feedback on school initiatives",
      "Notify parents of student achievements and concerns",
      "Facilitate parent-teacher communication easily",
      "Share event photos and updates in real-time",
    ],
    keyFeatures: [
      { title: "Homework Reminders", description: "Automated daily or weekly homework updates for parents" },
      { title: "Emergency Alerts", description: "Send urgent notifications instantly to all parents" },
      { title: "Attendance Tracking", description: "Notify parents of absences or late arrivals automatically" },
      { title: "Progress Reports", description: "Share student progress and achievements regularly" },
    ],
  },
  "event-companies": {
    title: "Event Companies",
    Icon: Calendar,
    description: "Manage events seamlessly from invitation to post-event feedback.",
    overview: "Event companies juggle multiple events, attendees, and communications simultaneously. Our platform centralizes event management and communication, making it easier to deliver exceptional experiences.",
    benefits: [
      "Send event invitations and track RSVPs automatically",
      "Provide real-time event updates and last-minute changes",
      "Share event details, schedules, and venue information",
      "Collect post-event feedback and testimonials",
      "Manage vendor communications efficiently",
      "Create VIP attendee groups for special updates",
    ],
    keyFeatures: [
      { title: "RSVP Management", description: "Automated invitation sending and response tracking" },
      { title: "Event Updates", description: "Send real-time updates about schedule changes or important information" },
      { title: "Feedback Collection", description: "Gather attendee feedback immediately after events" },
      { title: "Attendee Engagement", description: "Keep attendees engaged before, during, and after events" },
    ],
  },
  "healthcare-providers": {
    title: "Healthcare Providers",
    Icon: Briefcase,
    description: "Improve patient care and reduce no-shows with automated communication.",
    overview: "Healthcare providers need reliable ways to remind patients of appointments and share important health information. WhatsApp's high engagement rates ensure patients receive and read critical healthcare communications.",
    benefits: [
      "Send appointment reminders to reduce no-shows significantly",
      "Share test results and health reports securely",
      "Provide medication reminders and health tips",
      "Conduct pre-appointment health screenings",
      "Facilitate follow-up care and check-ins",
      "Answer common patient questions automatically",
    ],
    keyFeatures: [
      { title: "Appointment Reminders", description: "Automated reminders reduce no-shows by up to 70%" },
      { title: "Health Tips", description: "Share seasonal health advice and preventive care information" },
      { title: "Prescription Reminders", description: "Remind patients to take medications on schedule" },
      { title: "Follow-up Care", description: "Check in with patients after procedures or treatments" },
    ],
  },
  "retail-stores": {
    title: "Retail Stores",
    Icon: ShoppingBag,
    description: "Enhance customer experience and drive sales through personalized engagement.",
    overview: "Retail stores need to create memorable shopping experiences and build customer loyalty in a competitive market. Our WhatsApp solution enables personalized, timely communication that drives sales and repeat business.",
    benefits: [
      "Send order confirmations and shipping updates automatically",
      "Provide personalized product recommendations",
      "Answer product questions and provide instant support",
      "Share exclusive deals and early access to sales",
      "Process returns and exchanges efficiently",
      "Build customer loyalty through regular engagement",
    ],
    keyFeatures: [
      { title: "Order Tracking", description: "Keep customers informed about their order status in real-time" },
      { title: "Personal Shopping", description: "Provide personalized product recommendations based on preferences" },
      { title: "Exclusive Offers", description: "Share VIP deals and early sale access with loyal customers" },
      { title: "Customer Support", description: "Resolve queries instantly without phone calls or emails" },
    ],
  },
};

const UseCaseDetail = () => {
  const { id } = useParams();
  const useCase = id ? useCaseData[id as keyof typeof useCaseData] : null;

  if (!useCase) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-h2 text-foreground mb-4">Use Case Not Found</h1>
            <p className="text-body text-muted-foreground mb-8">The use case you're looking for doesn't exist.</p>
            <Link to="/use-cases">
              <Button className="rounded-button">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Use Cases
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const { title, Icon, description, overview, benefits, keyFeatures } = useCase;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="py-16 px-4 bg-background">
          <div className="container mx-auto max-w-4xl">
            <Link 
              to="/use-cases" 
              className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors text-small mb-8 animate-fade-in"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Use Cases
            </Link>

            <div className="text-center animate-fade-in-up">
              <div className="w-20 h-20 rounded-2xl bg-primary-muted flex items-center justify-center mx-auto mb-6">
                <Icon className="w-10 h-10 text-primary" strokeWidth={1.5} />
              </div>
              <h1 className="text-hero-mobile md:text-hero text-foreground mb-4">{title}</h1>
              <p className="text-body text-muted-foreground max-w-2xl mx-auto">{description}</p>
            </div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-16 px-4 bg-background-alt">
          <div className="container mx-auto max-w-4xl">
            <div className="glass-card p-8 md:p-12 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <h2 className="text-h2 text-foreground mb-6">Overview</h2>
              <p className="text-body text-muted-foreground leading-relaxed">{overview}</p>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 px-4 bg-background">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-h2 text-foreground mb-10 text-center animate-fade-in">Key Benefits</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-4 p-5 rounded-card bg-card shadow-card hover-lift animate-fade-in"
                  style={{ animationDelay: `${0.1 + index * 0.05}s` }}
                >
                  <div className="w-8 h-8 rounded-lg bg-primary-muted flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-primary" strokeWidth={2} />
                  </div>
                  <p className="text-body text-foreground">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-4 bg-background-alt">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-h2 text-foreground mb-10 text-center animate-fade-in">Key Features</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {keyFeatures.map((feature, index) => (
                <Card 
                  key={index} 
                  className="bg-card border-0 shadow-card rounded-card hover-lift animate-fade-in"
                  style={{ animationDelay: `${0.1 + index * 0.1}s` }}
                >
                  <CardHeader className="pb-2">
                    <div className="w-10 h-10 rounded-lg bg-primary-muted flex items-center justify-center mb-4">
                      <span className="text-primary font-semibold text-small">0{index + 1}</span>
                    </div>
                    <CardTitle className="text-h3 font-medium">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-body text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-primary-muted to-background">
          <div className="container mx-auto max-w-2xl text-center animate-fade-in">
            <h2 className="text-h2 text-foreground mb-4">Ready to Get Started?</h2>
            <p className="text-body text-muted-foreground mb-8 max-w-lg mx-auto">
              Transform your {title.toLowerCase()} communication today with our WhatsApp-based platform.
            </p>
            <Button size="lg" className="rounded-button px-8">
              Schedule a Demo
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default UseCaseDetail;
