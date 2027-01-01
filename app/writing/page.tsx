import Navigation from "@/components/navigation"

export default function Writing() {
  const articles = [
    {
      title: "Abundance Is a Network Problem",
      excerpt: "A memo from Stanford Venture Fund on how networks shape abundance.",
      date: "Stanford Venture Fund",
      readTime: "Memo"
    }
  ]

  return (
    <div className="min-h-screen bg-white text-[#102A43]">
      <Navigation isHomePage={false} />

      <div className="container mx-auto px-8 py-16">
        <div className="max-w-4xl">
          <h1 className="text-6xl lg:text-9xl font-light mb-16">Writing</h1>

          <div className="space-y-8">
            {articles.map((article) => (
              <article key={article.title} className="border-b border-[#D9E2EC] pb-8 last:border-b-0">
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                  <span>{article.date}</span>
                  <span className="text-gray-400">•</span>
                  <span>{article.readTime}</span>
                </div>
                
                <h3 className="text-2xl font-medium mb-4 text-[#102A43]">
                  <a href="https://svfund.stanford.edu/memos/abundance-is-a-network-problem/" target="_blank" rel="noopener noreferrer" className="hover:text-[#1E3A5F] transition-colors duration-300">
                    {article.title}
                  </a>
                </h3>
                
                <p className="text-lg leading-8 text-gray-700 mb-6">
                  {article.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <a href="https://svfund.stanford.edu/memos/abundance-is-a-network-problem/" target="_blank" rel="noopener noreferrer" className="text-[#1E3A5F] hover:text-[#274C77] transition-colors duration-300 underline decoration-2 underline-offset-4 hover:decoration-[#274C77] text-lg">
                    Read memo →
                  </a>
                </div>
              </article>
            ))}

            {/* Substack Subscription */}
            <div className="pt-8 border-t border-[#D9E2EC]">
              <p className="text-lg leading-8 text-gray-700">
                Subscribe to my newsletter on{" "}
                <a
                  href="https://substack.com/@danicasun/notes?utm_campaign=profile&utm_medium=profile-page"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1E3A5F] hover:text-[#274C77] transition-colors duration-300 underline decoration-2 underline-offset-4 hover:decoration-[#274C77]"
                >
                  Substack
                </a>{" "}
                for updates on my journey exploring the intersection of technology, sustainability, and startups.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
