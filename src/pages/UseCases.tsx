import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import UseCaseCard from "@/components/UseCaseCard";
import { Church, Building2, School, Calendar, Briefcase, ShoppingBag } from "lucide-react";

const useCases = [
  {
    id: "churches",
    title: "Churches",
    description: "Churches can use our platform to engage their congregation, send daily devotionals, and organize community events effortlessly.",
    Icon: Church,
  },
  {
    id: "small-businesses",
    title: "Small Businesses",
    description: "Small businesses can leverage our chatbot to provide instant customer support, schedule appointments, and send personalized promotions.",
    Icon: Building2,
  },
  {
    id: "schools",
    title: "Schools",
    description: "Schools can streamline communication with parents, send homework reminders, and conduct quick surveys for feedback on school initiatives.",
    Icon: School,
  },
  {
    id: "event-companies",
    title: "Event Companies",
    description: "Event companies can manage RSVPs, send event updates, and gather post-event feedback seamlessly through our WhatsApp platform.",
    Icon: Calendar,
  },
  {
    id: "healthcare-providers",
    title: "Healthcare Providers",
    description: "Healthcare providers can use our chatbot for appointment reminders, health tips distribution, and quick patient follow-ups.",
    Icon: Briefcase,
  },
  {
    id: "retail-stores",
    title: "Retail Stores",
    description: "Retail stores can enhance customer experience with order updates, personalized recommendations, and instant query resolutions.",
    Icon: ShoppingBag,
  },
];

const UseCases = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <header className="text-center mb-16 animate-fade-in-up">
            <p className="text-muted-foreground text-body mb-4">
              Explore our solutions
            </p>
            <h1 className="text-hero-mobile md:text-hero text-foreground mb-4">
              Use Cases
            </h1>
            <p className="text-body text-muted-foreground max-w-xl mx-auto">
              Discover how different industries leverage our WhatsApp-based platform to transform their communication and engagement.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {useCases.map((useCase, index) => (
              <article 
                key={useCase.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <UseCaseCard {...useCase} />
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default UseCases;
