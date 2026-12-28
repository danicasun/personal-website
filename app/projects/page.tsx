import Navigation from "@/components/navigation"

export default function Projects() {
  const projects = [
    {
      title: "Piezoelectric Energy-Harvesting Dance Floor",
      description: "Leading a team to design and build an interactive dance floor using piezoelectric technology to generate electricity from foot traffic, powering LED 'Infinity Mirrors'. To be displayed at TreeHacks.",
      tags: ["Piezoelectric Sensors", "Embedded Systems", "Power Electronics"]
    },
    {
      title: "Stanford Sherlock",
      description: "This project analyzes a year of SLURM sacct job data from Stanford's Sherlock cluster—covering ~860,000 jobs—to produce anonymized JSON summaries of user activity, resource usage, job outcomes, and temporal patterns that power a public dashboard",
      link: "https://stanfordsherlockcomputing.vercel.app/",
      linkText: "View Dashboard",
      tags: ["Python Data Analysis", "Full-Stack Web (Next.js, TypeScript)", "HPC (SLURM/sacct)"]
    },
    {
      title: "XiaoPrompt - HackMIT 2025",
      description: "This project lowers the cost and carbon footprint of GenAI by compressing prompts through a lightweight LLM and optional Chinese translation, reducing token usage by over 50% without sacrificing accuracy. Awarded 2nd place in the Sustainable Smart AI track at HackMIT 2025.",
      link: "https://xiaoprompt.vercel.app/",
      linkText: "View Project",
      tags: ["API Development", "Full-Stack Web (React, Next.js, Supabase)", "Prompt Optimization"]
    },
    {
      title: "Climate x AI Market Map",
      description: "Helping Climactic VC develop their comprehensive Climate x AI Market map, which showcases over 200+ companies applying AI to build solutions across various sectors including energy, construction, and agriculture.",
      link: "https://www.climactic.vc/climate-ai-market",
      linkText: "View Market Map",
      tags: ["Sourcing", "Market Intelligence", "Strategic Research"]
    },
    {
      title: "PriorityQueue - TreeHacks 2025 Winner",
      description: "Tackling the U.S. electricity grid interconnection queue. Developed a user-centric platform that visualizes geospatial data of generation stations, manages each developer's projects, and organizes said projects into clusters using proprietary algorithms.",
      link: "https://devpost.com/software/priorityqueue#updates",
      linkText: "View on Devpost",
      tags: ["Full-Stack Web (Next.js, MongoDB)", "Geospatial Analytics", "AI (RAG, OpenAI API, Elastic)"]
    },
    {
      title: "EcoSort",
      description: "An app that uses image recognition to identify whether an item should be composted, recycled, or belongs in the landfill, tackling the expensive and harmful issue of compost contamination.",
      link: "https://drive.google.com/file/d/1jNO8bsFaV-MftNfmzfm8wK01zjpf67Mv/view",
      linkText: "View Demo Video",
      tags: ["Full-Stack Mobile App", "Computer Vision"]
    },
    {
      title: "Stanford Course Semantic Search Engine",
      description: "Advanced search engine implementation using semantic analysis to improve course discovery and matching for Stanford University courses.",
      tags: ["Natural Language Processing", "Search Technology"]
    }
  ]

  return (
    <div className="min-h-screen bg-white text-[#102A43]">
      <Navigation isHomePage={false} />

      <div className="container mx-auto px-8 py-16">
        <div className="max-w-4xl">
          <h1 className="text-6xl lg:text-9xl font-light mb-16">Projects</h1>

          {/* Projects Grid */}
          <div className="space-y-8">
            {projects.map((project) => (
              <div
                key={project.title}
                className="border-b border-[#D9E2EC] pb-8 last:border-b-0"
              >
                <h3 className="text-2xl font-medium mb-4 leading-tight text-[#102A43]">
                  {project.title}
                </h3>
                
                <p className="text-lg leading-8 text-gray-700 mb-6">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-[#EFF4F8] text-[#1E3A5F] text-sm rounded-full border border-green-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Button */}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-[#1E3A5F] hover:text-[#274C77] transition-colors duration-300 underline decoration-2 underline-offset-4 hover:decoration-[#274C77] text-lg"
                  >
                    {project.linkText} →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
