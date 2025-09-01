import { Phone, Clock, MessageSquare, Star, TrendingDown, AlertTriangle, Database, Settings, Bot } from 'lucide-react';
import { motion } from "framer-motion";

const ProblemSection = () => {
  const problems = [
    { icon: Phone, title: "Missed Calls = Missed Money", stat: "85%", description: "Most customers won’t call back if their first call goes unanswered." },
    { icon: Clock, title: "Speed Sells", stat: "300%", description: "Following up within 10 minutes boosts conversions by 300%." },
    { icon: MessageSquare, title: "Delayed Chat Response", stat: "5 min", description: "Customers expect replies in under 5 minutes." },
    { icon: TrendingDown, title: "After-Hours Calls", stat: "45%", description: "Almost half of calls happen outside business hours." },
    { icon: AlertTriangle, title: "Follow-Up Needed", stat: "60%", description: "60% of sales need at least 5 follow-ups." },
    { icon: Star, title: "Reviews Impact", stat: "1 star", description: "A single bad review can ruin reputation." },
    { icon: Phone, title: "Lost Leads", stat: "70%", description: "Leads disappear if unanswered in the first hour." },
    { icon: Clock, title: "Response Time", stat: "10x", description: "Faster replies make you 10x more likely to close." },
    { icon: MessageSquare, title: "No Chatbot?", stat: "24/7", description: "Customers expect businesses to be available anytime." },
    { icon: TrendingDown, title: "Competitor Advantage", stat: "2x", description: "Competitors responding faster win double the business." },
    { icon: AlertTriangle, title: "Lost Follow-Up", stat: "44%", description: "Nearly half of businesses stop after one follow-up." },
    { icon: Star, title: "Reputation Loss", stat: "90%", description: "90% of customers read reviews before buying." },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary/10 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          {/* <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">The Real Struggles</span>
          </h2> */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-orange-400/40 mb-6">
              <span className="text-4xl md:text-2xl font-medium text-orange-500">The Real Struggles</span>
            </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Small businesses face these challenges every single day.
          </p>
        </div>

        {/* Marquee Wrapper */}
        <div className="space-y-12">
          {/* Row 1 */}
          <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <div className="flex gap-6 animate-marquee">
              {problems.map((problem, idx) => {
                const Icon = problem.icon;
                return (
                  <div
                    key={idx}
                    className="group backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-xl w-72 flex-shrink-0 transition-all duration-500 hover:scale-105 hover:rotate-[1deg] relative overflow-hidden"
                  >
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-orange-500/20 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                    <div className="flex items-center gap-3 mb-4 relative z-10">
                      <div className="w-10 h-10 bg-gradient-to-r from-orange-500/20 to-orange-400/10 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-orange-400" />
                      </div>
                      <div className="text-xl font-bold text-orange-400">{problem.stat}</div>
                    </div>

                    <h3 className="text-lg font-semibold mb-2 relative z-10">{problem.title}</h3>
                    <p className="text-sm text-muted-foreground relative z-10">{problem.description}</p>
                  </div>
                );
              })}
            </div>

            {/* Duplicate row for seamless loop */}
            <div className="flex gap-6 animate-marquee" aria-hidden="true">
              {problems.map((problem, idx) => {
                const Icon = problem.icon;
                return (
                  <div
                    key={`dup-${idx}`}
                    className="group backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-xl w-72 flex-shrink-0 transition-all duration-500 hover:scale-105 hover:rotate-[1deg] relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-orange-500/20 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    <div className="flex items-center gap-3 mb-4 relative z-10">
                      <div className="w-10 h-10 bg-gradient-to-r from-orange-500/20 to-orange-400/10 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-orange-400" />
                      </div>
                      <div className="text-xl font-bold text-orange-400">{problem.stat}</div>
                    </div>
                    <h3 className="text-lg font-semibold mb-2 relative z-10">{problem.title}</h3>
                    <p className="text-sm text-muted-foreground relative z-10">{problem.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Row 2 (reverse) */}
          <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <div className="flex gap-6 animate-marquee-reverse">
              {problems.map((problem, idx) => {
                const Icon = problem.icon;
                return (
                  <div
                    key={`rev-${idx}`}
                    className="group backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-xl w-72 flex-shrink-0 transition-all duration-500 hover:scale-105 hover:-rotate-[1deg] relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-orange-500/20 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    <div className="flex items-center gap-3 mb-4 relative z-10">
                      <div className="w-10 h-10 bg-gradient-to-r from-orange-500/20 to-orange-400/10 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-orange-400" />
                      </div>
                      <div className="text-xl font-bold text-orange-400">{problem.stat}</div>
                    </div>
                    <h3 className="text-lg font-semibold mb-2 relative z-10">{problem.title}</h3>
                    <p className="text-sm text-muted-foreground relative z-10">{problem.description}</p>
                  </div>
                );
              })}
            </div>

            {/* Duplicate row reverse */}
            <div className="flex gap-6 animate-marquee-reverse" aria-hidden="true">
              {problems.map((problem, idx) => {
                const Icon = problem.icon;
                return (
                  <div
                    key={`revdup-${idx}`}
                    className="group backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-xl w-72 flex-shrink-0 transition-all duration-500 hover:scale-105 hover:-rotate-[1deg] relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-orange-500/20 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    <div className="flex items-center gap-3 mb-4 relative z-10">
                      <div className="w-10 h-10 bg-gradient-to-r from-orange-500/20 to-orange-400/10 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-orange-400" />
                      </div>
                      <div className="text-xl font-bold text-orange-400">{problem.stat}</div>
                    </div>
                    <h3 className="text-lg font-semibold mb-2 relative z-10">{problem.title}</h3>
                    <p className="text-sm text-muted-foreground relative z-10">{problem.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
