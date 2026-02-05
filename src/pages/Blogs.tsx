import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const BLOGS_PER_PAGE = 6;

const mockBlogs = [
  {
    id: 1,
    title: "WhatsApp-Based Research: The Future of User Studies",
    author: "Dr. Sarah Chen",
    date: "2024-03-15",
    excerpt: "Discover how WhatsApp is revolutionizing user research with higher response rates and more authentic participant engagement.",
    imageUrl: "/placeholder.svg",
  },
  {
    id: 2,
    title: "Maximizing Response Rates in Mobile Research",
    author: "James Martinez",
    date: "2024-03-10",
    excerpt: "Learn proven strategies to boost participant engagement and improve data quality in mobile-first research studies.",
    imageUrl: "/placeholder.svg",
  },
  {
    id: 3,
    title: "Ethics in Conversational Research",
    author: "Prof. Emily Watson",
    date: "2024-03-05",
    excerpt: "Understanding privacy, consent, and ethical considerations when conducting research through messaging platforms.",
    imageUrl: "/placeholder.svg",
  },
  {
    id: 4,
    title: "Case Study: 85% Response Rate Achievement",
    author: "Michael Brown",
    date: "2024-02-28",
    excerpt: "How one research team achieved unprecedented response rates using WhatsApp-based methodology.",
    imageUrl: "/placeholder.svg",
  },
  {
    id: 5,
    title: "Designing Effective Chatbot Surveys",
    author: "Lisa Anderson",
    date: "2024-02-20",
    excerpt: "Best practices for creating conversational surveys that participants actually want to complete.",
    imageUrl: "/placeholder.svg",
  },
  {
    id: 6,
    title: "AI-Powered Research Analysis",
    author: "Dr. Robert Kim",
    date: "2024-02-15",
    excerpt: "Leveraging artificial intelligence to extract deeper insights from conversational research data.",
    imageUrl: "/placeholder.svg",
  },
  {
    id: 7,
    title: "Multi-Language Research at Scale",
    author: "Sofia Garcia",
    date: "2024-02-10",
    excerpt: "Conducting global research studies with real-time translation and cultural adaptation.",
    imageUrl: "/placeholder.svg",
  },
].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

const Blogs = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(mockBlogs.length / BLOGS_PER_PAGE);
  const startIndex = (currentPage - 1) * BLOGS_PER_PAGE;
  const currentBlogs = mockBlogs.slice(startIndex, startIndex + BLOGS_PER_PAGE);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen" style={{ fontFamily: 'Roboto, sans-serif' }}>
      <Navigation />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <header className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Research Insights & Updates
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Latest articles, case studies, and best practices in modern research methodology
            </p>
          </header>

          {mockBlogs.length === 0 ? (
            <div className="text-center py-16" role="status" aria-live="polite">
              <p className="text-xl text-muted-foreground">No blogs available at the moment.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {currentBlogs.map((blog) => (
                  <article key={blog.id}>
                    <BlogCard {...blog} />
                  </article>
                ))}
              </div>

              {totalPages > 1 && (
                <nav aria-label="Blog pagination">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                          aria-disabled={currentPage === 1}
                          className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                          tabIndex={currentPage === 1 ? -1 : 0}
                        />
                      </PaginationItem>
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <PaginationItem key={page}>
                          <PaginationLink
                            onClick={() => handlePageChange(page)}
                            isActive={currentPage === page}
                            aria-current={currentPage === page ? "page" : undefined}
                            className="cursor-pointer"
                            tabIndex={0}
                          >
                            {page}
                          </PaginationLink>
                        </PaginationItem>
                      ))}
                      <PaginationItem>
                        <PaginationNext
                          onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                          aria-disabled={currentPage === totalPages}
                          className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                          tabIndex={currentPage === totalPages ? -1 : 0}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </nav>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Blogs;
