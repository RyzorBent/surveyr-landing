import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface UseCaseCardProps {
  id: string;
  title: string;
  description: string;
  Icon: LucideIcon;
}

const UseCaseCard = ({ id, title, description, Icon }: UseCaseCardProps) => {
  return (
    <Link to={`/use-cases/${id}`} className="block h-full group">
      <Card className="h-full bg-card border-0 shadow-card rounded-card hover-lift">
        <CardHeader className="flex flex-col items-center text-center pt-8 pb-4">
          <div className="w-14 h-14 rounded-xl bg-primary-muted flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors duration-300">
            <Icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
          </div>
          <h3 className="text-h3 font-medium text-foreground group-hover:text-primary transition-colors duration-300">{title}</h3>
        </CardHeader>
        <CardContent className="text-center pb-8">
          <p className="text-body text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </Link>
  );
};

export default UseCaseCard;
