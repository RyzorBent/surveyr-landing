import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Calendar, User } from "lucide-react";

interface BlogCardProps {
  id: number;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  imageUrl: string;
}

const BlogCard = ({ id, title, author, date, excerpt, imageUrl }: BlogCardProps) => {
  const [imgError, setImgError] = useState(false);

  return (
    <Link to={`/blogs/${id}`} className="block h-full">
      <Card className="h-full hover:shadow-hover transition-all duration-300 cursor-pointer">
        <div className="aspect-video overflow-hidden rounded-t-lg">
          <img
            src={imgError ? "/placeholder.svg" : imageUrl}
            alt={title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        </div>
        <CardHeader>
          <h3 className="text-xl font-semibold text-foreground line-clamp-2">{title}</h3>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
            <div className="flex items-center gap-1" aria-label={`Author: ${author}`}>
              <User className="w-4 h-4" aria-hidden="true" />
              <span>{author}</span>
            </div>
            <div className="flex items-center gap-1" aria-label={`Published: ${date}`}>
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>{date}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground line-clamp-3">{excerpt}</p>
        </CardContent>
      </Card>
    </Link>
  );
};

export default BlogCard;
