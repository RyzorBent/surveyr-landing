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
      metric: "Response rates",
      whatsapp: "89% average",
      email: "12% average",
    },
    {
      metric: "User engagement",
      whatsapp: "Real-time, natural flow",
      email: "Delayed, formal",
    },
    {
      metric: "Platform familiarity",
      whatsapp: "Daily-use app",
      email: "Often ignored",
    },
    {
      metric: "Study completion",
      whatsapp: "94% completion",
      email: "31% completion",
    },
    {
      metric: "Insight quality",
      whatsapp: "Authentic, spontaneous",
      email: "Considered, filtered",
    },
  ];

  return (
    <section className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-h2 mb-4 text-foreground">
            Why teams are moving beyond email surveys
          </h2>
        </div>

        <div className="bg-card rounded-card shadow-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-0">
                <TableHead className="w-[200px] text-muted-foreground font-medium">Metric</TableHead>
                <TableHead className="font-medium text-foreground bg-primary-muted/50">
                  WhatsApp
                </TableHead>
                <TableHead className="font-medium text-muted-foreground">
                  Email
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {comparisons.map((item, index) => (
                <TableRow 
                  key={index} 
                  className={`border-0 ${index % 2 === 0 ? 'bg-muted/30' : 'bg-transparent'}`}
                >
                  <TableCell className="font-medium text-foreground">
                    {item.metric}
                  </TableCell>
                  <TableCell className="text-foreground bg-primary-muted/30">
                    {item.whatsapp}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {item.email}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;
