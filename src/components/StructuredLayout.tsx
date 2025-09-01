import React from 'react';
import {
  Phone,
  Clock,
  MessageSquare,
  Star,
  TrendingDown,
  AlertTriangle,
  Database,
  Settings,
  Bot,
  Zap,
  Plus,
  GitBranch,
  Shield,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'framer-motion';

// --- Animation Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// --- Custom Components and Styles ---
const Card = ({ children, className }) => (
  <motion.div
    variants={fadeInUp}
    whileHover={{ scale: 1.02 }}
    transition={{ duration: 0.3 }}
    className={`relative p-6 rounded-2xl bg-gradient-to-br from-[#0e0e12] to-[#141420] text-white border border-white/10 shadow-xl overflow-hidden group ${className}`}
  >
    {children}
  </motion.div>
);

const FeatureCard = ({ icon, title, description, className, buttonText, buttonHref }) => (
  <Card className={`hover:from-[#572f51] hover:to-[#251626] transition-all duration-500 ${className}`}>
    <motion.div variants={fadeInUp} className="flex flex-col items-start">
      <div className="p-3 rounded-full bg-orange-500/10">
        {icon}
      </div>
      <h3 className="text-xl font-bold mt-4">{title}</h3>
      <p className="mt-2 text-gray-300">{description}</p>
      {buttonText && (
        <a
          href={buttonHref}
          className="mt-6 inline-flex items-center text-orange-400 font-semibold transition-all duration-300 hover:text-orange-500"
        >
          {buttonText}
          <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
        </a>
      )}
    </motion.div>
  </Card>
);

// --- Main Layout Component ---
const StructuredLayout = () => {
  return (
    <section className="py-20 bg-[#0a0a0f] text-white overflow-hidden">
      <motion.div
        className="max-w-7xl mx-auto px-6 space-y-12"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Top Section: Build and Chat Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left Card: Build multi-step agents */}
          <Card className=" hover:from-[#f97316] hover:to-[#6e41de]  transition-all duration-500 relative min-h-[30rem] md:min-h-[40rem] p-8 md:p-12">
            <div className="relative z-10">
              <motion.h3 variants={fadeInUp} className="text-3xl font-bold mb-4">
                Build multi-step agents <br /> calling custom tools
              </motion.h3>
              <motion.p
                variants={fadeInUp}
                className="mt-4 text-gray-300 text-lg max-w-lg"
              >
                Create agentic systems on a single screen. Integrate any LLM into workflows as fast as drag-and-drop.
              </motion.p>
              <motion.button
                variants={fadeInUp}
                className="mt-8 bg-gradient-to-r from-orange-500 to-pink-500 px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105"
              >
                Explore AI →
              </motion.button>
            </div>
            {/* Floating graphic */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 0.3, y: 0 }}
              transition={{ duration: 1.2 }}
              className="absolute right-0 bottom-0 h-2/3 w-2/3 flex items-end justify-end"
            >
              <Zap className="w-32 h-32 text-orange-400 opacity-30" />
            </motion.div>
          </Card>

          {/* Right Card: Chat with your own data */}
          <Card className=" hover:from-[#261c28] hover:to-[#392445] transition-all duration-500  p-8 md:p-12 flex flex-col min-h-[30rem] md:min-h-[40rem]">
            <div className="relative z-10 flex-grow">
              <motion.h3 variants={fadeInUp} className="text-3xl font-bold mb-4">
                Chat with your own data
              </motion.h3>
              <motion.p variants={fadeInUp} className="mt-4 text-gray-300 text-lg max-w-lg">
                Use Slack, Teams, or voice to get answers from your data, create tasks, and complete workflows.
              </motion.p>
            </div>
            <motion.div
              variants={fadeInUp}
              className="relative flex-grow mt-8 p-6 bg-[#0a0a0f] rounded-xl border border-white/10 overflow-auto scrollbar-hide"
            >
              <div className="space-y-4 text-sm">
                <div className="flex justify-end">
                  <div className="bg-orange-500/20 text-orange-400 p-3 rounded-xl max-w-[80%]">
                    Who held meetings with SpaceX last week?
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-white/5 text-gray-300 p-3 rounded-xl max-w-[80%]">
                    On Wednesday, Joe updated the status to "won" in Salesforce after a Zoom call.
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-white/5 text-gray-300 p-3 rounded-xl max-w-[80%]">
                    On Thursday, Sue provided on-site support and closed the ServiceNow ticket.
                  </div>
                </div>
              </div>
            </motion.div>
          </Card>
        </div>

        {/* Bottom Section: Self-host and Other Features */}
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          {/* Left Card: Self-host everything */}
          <Card className="hover:from-[#f97316] hover:to-[#6e41de]    transition-all duration-500  p-8 md:p-12 relative flex flex-col">
            <div className="relative z-10 flex-grow">
              <motion.h3 variants={fadeInUp} className="text-3xl font-bold mb-4">
                Self-host everything <br /> - including AI models
              </motion.h3>
              <motion.p variants={fadeInUp} className="mt-4 text-gray-300 text-lg">
                Protect your data by deploying on-prem.
              </motion.p>
              <ul className="mt-6 space-y-3">
                <motion.li variants={fadeInUp} className="flex items-center text-gray-300">
                  <GitBranch className="w-5 h-5 mr-2 text-orange-400" />
                  Access the full source code on GitHub for total control and security.
                </motion.li>
                <motion.li variants={fadeInUp} className="flex items-center text-gray-300">
                  <Shield className="w-5 h-5 mr-2 text-orange-400" />
                  Deploy with Docker for secure, scalable solutions.
                </motion.li>
              </ul>
            </div>
            {/* Local AI graphic placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 0.6, scale: 1 }}
              transition={{ duration: 1 }}
              className="absolute right-6 bottom-6"
            >
              <Database className="w-20 h-20 text-orange-400 opacity-30" />
            </motion.div>
          </Card>

          {/* Right Card: Features Section */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={staggerContainer}
          >
            <FeatureCard
              icon={<Zap className="w-10 h-10 text-orange-400" />}
              title="Faster Automations"
              description="Automate tasks and processes at lightning speed."
            />
            <FeatureCard
              icon={<Clock className="w-10 h-10 text-orange-400" />}
              title="Time-Saving"
              description="Save hundreds of hours every month with efficient workflows."
            />
            <FeatureCard
              icon={<Star className="w-10 h-10 text-orange-400" />}
              title="High Satisfaction"
              description="Achieve near-perfect customer satisfaction with quick responses."
            />
            <FeatureCard
              icon={<Bot className="w-10 h-10 text-orange-400" />}
              title="Chat with your data"
              description="Use Slack, Teams, or voice to get answers from your data, create tasks, and complete workflows."
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default StructuredLayout;
