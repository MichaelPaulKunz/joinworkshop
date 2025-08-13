
import { Button } from "@/components/ui/button";
import { ArrowRight } from 'lucide-react'; // ChevronDown removed as it's no longer used
import { motion } from 'framer-motion';

export default function HeroSection() {
  // scrollToFeatures function removed as the associated scroll button is removed
  // const scrollToFeatures = () => {
  //   document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
  // };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 flex items-center justify-center overflow-hidden bg-gray-50">
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight"
          >
            Gather Better Feedback.
            <span className="block">
              Craft Your Best Work.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg md:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed"
          >
            Workshop makes it easy to share your work, exchange meaningful feedback, and keep every draft and discussion organized. Connect with your writing community in one focused space.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button 
              size="lg" 
              className="px-8 py-4 bg-black hover:bg-gray-800 text-white text-lg font-semibold shadow-lg group"
              disabled
            >
              Join Soon!
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

        </motion.div>
      </div>
      {/* The scroll down button and its associated design elements have been removed */}
      {/*
      <motion.button
          onClick={scrollToFeatures}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400 hover:text-gray-600 transition-colors group"
        >
          <div className="flex flex-col items-center space-y-1">
            <ChevronDown className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </div>
      </motion.button>
      */}
    </section>
  );
}
