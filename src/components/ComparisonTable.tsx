import { Check, X } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const ComparisonTable = () => {
  const comparisons = [
    {
      metric: "Response Rates",
      whatsapp: "89% average response rate",
      email: "12% average response rate",
      whatsappGood: true,
    },
    {
      metric: "User Engagement",
      whatsapp: "Real-time conversations, natural flow",
      email: "Delayed responses, formal barriers",
      whatsappGood: true,
    },
    {
      metric: "Platform Familiarity",
      whatsapp: "Daily-use app, comfortable for users",
      email: "Often ignored, inbox overload",
      whatsappGood: true,
    },
    {
      metric: "Study Completion",
      whatsapp: "94% completion rate for diary studies",
      email: "31% completion rate typical",
      whatsappGood: true,
    },
    {
      metric: "Insight Quality",
      whatsapp: "Authentic, spontaneous responses",
      email: "Formal, considered responses",
      whatsappGood: true,
    },
  ];

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            WhatsApp vs Email Research
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See why leading research teams are switching to WhatsApp-powered insights
          </p>
        </div>

        <div className="bg-card rounded-xl shadow-card overflow-hidden border border-border">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-[200px] font-bold text-foreground">Comparison</TableHead>
                <TableHead className="font-bold text-primary">
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-success" />
                    WhatsApp Research
                  </div>
                </TableHead>
                <TableHead className="font-bold text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <X className="w-5 h-5 text-muted-foreground" />
                    Email Research
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {comparisons.map((item, index) => (
                <TableRow 
                  key={index} 
                  className="hover:bg-muted/20 transition-colors"
                >
                  <TableCell className="font-semibold text-foreground">
                    {item.metric}
                  </TableCell>
                  <TableCell className="text-foreground">
                    <div className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                      <span>{item.whatsapp}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <X className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <span>{item.email}</span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            Data based on thousands of research studies across African and emerging markets
          </p>
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;