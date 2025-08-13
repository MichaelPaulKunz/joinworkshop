
import React from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, Users, TrendingUp } from 'lucide-react';

export default function HowItWorksSection() {
  const steps = [
    {
      icon: UploadCloud,
      title: "1. Upload Your Work",
      description: "Bring your manuscript into your private, organized library. Whether it's a new draft or a work-in-progress, getting started is simple."
    },
    {
      icon: Users,
      title: "2. Invite & Collaborate",
      description: "Share your piece with trusted reviewers. Our inline commenting and feedback tools make collaboration focused and productive."
    },
    {
      icon: TrendingUp,
      title: "3. Revise & Grow",
      description: "Use powerful analytics and version history to understand feedback, track your progress, and see your story evolve with each revision."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            A Simple Path to Better Writing
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Start receiving valuable feedback and improving your craft today.
          </p>
        </motion.div>

        <div className="relative">
            
            <div className="relative grid md:grid-cols-3 gap-12">
            {steps.map((step, index) => (
                <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center"
                >
                    <div className="relative inline-block">
                        <div className="w-20 h-20 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                            <step.icon className="w-10 h-10 text-gray-700" />
                        </div>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </motion.div>
            ))}
            </div>
        </div>
      </div>
    </section>
  );
}
