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
    <Link to={`/use-cases/${id}`} className="block h-full">
      <Card className="h-full hover:shadow-hover transition-all duration-300 cursor-pointer hover-scale">
        <CardHeader className="flex flex-col items-center text-center pt-8">
          <div className="w-16 h-16 mb-4 flex items-center justify-center">
            <Icon className="w-16 h-16 text-primary" strokeWidth={1.5} />
          </div>
          <h3 className="text-2xl font-semibold text-foreground">{title}</h3>
        </CardHeader>
        <CardContent className="text-center pb-8">
          <p className="text-muted-foreground leading-relaxed">{description}</p>
        </CardContent>
      </Card>
    </Link>
  );
};

export default UseCaseCard;
