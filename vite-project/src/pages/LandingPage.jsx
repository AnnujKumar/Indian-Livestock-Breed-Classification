import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Brain, Zap, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

// Animation Variants
const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.2 } }
};

export default function Home() {
  return (
    <div className="relative flex flex-col min-h-screen bg-zinc-50 text-zinc-950 overflow-hidden font-sans">
      
      {/* BRIGHT DYNAMIC BACKGROUND */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_40%_at_50%_50%,rgba(16,185,129,0.08),transparent)]" />
      <div className="absolute inset-0 -z-10 bg-[grid-zinc-200/[0.2]] [mask-image:radial-gradient(ellipse_at_center,white,transparent)]" />

      <main className="flex-1">

        {/* HERO SECTION */}
        <motion.section 
          {...fadeIn}
          className="w-full py-32 md:py-48 flex justify-center border-b border-zinc-200/50"
        >
          <div className="container px-4 md:px-6 text-center space-y-8">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-bold border border-emerald-200"
            >
              🚀 v1.0 Live: Indian Livestock Dataset
            </motion.div>

            <h1 className="text-6xl font-black tracking-tight sm:text-7xl md:text-8xl lg:text-9xl text-zinc-900 leading-[0.9]">
              CattleID <br />
              <span className="text-emerald-600 italic">Intelligence.</span>
            </h1>

            <p className="mx-auto max-w-[600px] text-zinc-500 md:text-xl font-medium">
              Identify Gir, Sahiwal, and Jersey breeds instantly. 
              Powered by deep learning, designed for the field.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <Link to="/app">
                <Button size="lg" className="h-14 px-10 text-lg font-bold bg-zinc-900 hover:bg-zinc-800 text-white rounded-2xl shadow-xl hover:shadow-emerald-500/20 transition-all">
                  Start Analysis <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </motion.section>

        {/* FEATURES GRID */}
        <motion.section 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: false }}
          className="w-full py-28 flex justify-center bg-white"
        >
          <div className="container px-4 md:px-6 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            <Feature icon={<Brain />} title="Neural Logic" desc="MobileNetV2 architecture optimized for local devices." />
            <Feature icon={<Zap />} title="Sub-Second" desc="Inference happens in under 400ms on standard hardware." />
            <Feature icon={<ShieldCheck />} title="Regional" desc="Specific focus on Indian dairy and draught breeds." />
          </div>
        </motion.section>

        {/* WHY CHOOSE US (Realistic Stat) */}
        <motion.section 
          {...fadeIn}
          className="w-full py-28 flex justify-center"
        >
          <div className="container px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-black text-zinc-900">Built for Accuracy.</h2>
              <p className="text-zinc-600 text-lg leading-relaxed">
                Most general AI fails at specific livestock nuances. Our model is fine-tuned 
                exclusively on regional cattle features like hump structure and ear length.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-2xl border border-zinc-200 shadow-sm">
                  <p className="text-3xl font-bold text-emerald-600">42.0%</p>
                  <p className="text-xs text-zinc-400 font-bold uppercase tracking-wider">Current Accuracy</p>
                </div>
                <div className="p-4 bg-white rounded-2xl border border-zinc-200 shadow-sm">
                  <p className="text-3xl font-bold text-zinc-900">4</p>
                  <p className="text-xs text-zinc-400 font-bold uppercase tracking-wider">Core Breeds</p>
                </div>
              </div>
            </div>
            <motion.div 
              whileHover={{ rotate: 1 }}
              className="aspect-square bg-gradient-to-br from-emerald-400 to-teal-500 rounded-[3rem] shadow-2xl flex items-center justify-center p-12 text-white overflow-hidden relative"
            >
                <div className="absolute inset-0 bg-white/10 backdrop-blur-3xl m-8 rounded-[2rem] border border-white/20 flex flex-col items-center justify-center text-center p-6">
                    <span className="text-sm font-bold uppercase tracking-widest opacity-70">Model Health</span>
                    <span className="text-6xl font-black">STABLE</span>
                </div>
            </motion.div>
          </div>
        </motion.section>

        {/* FINAL CALL TO ACTION */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false }}
          className="w-full py-32 flex justify-center text-center"
        >
          <div className="container px-4 md:px-6 bg-emerald-600 py-20 rounded-[4rem] text-white shadow-3xl shadow-emerald-500/40">
            <h2 className="text-4xl md:text-7xl font-black mb-8 leading-none">Ready to <br/> Analyze?</h2>
            <Link to="/app">
              <Button size="xl" className="h-16 px-12 text-xl font-bold bg-white text-emerald-600 hover:bg-zinc-100 rounded-2xl">
                Get Started Now
              </Button>
            </Link>
          </div>
        </motion.section>

      </main>

      <footer className="w-full py-12 border-t border-zinc-200 text-center text-zinc-400 font-medium">
        © {new Date().getFullYear()} CattleID Lab. Experimental Release.
      </footer>
    </div>
  );
}

function Feature({ icon, title, desc }) {
  return (
    <motion.div 
      variants={fadeIn}
      className="p-10 rounded-[2.5rem] bg-zinc-50 border border-zinc-200 hover:border-emerald-400 hover:bg-white transition-all duration-500 group shadow-sm hover:shadow-xl hover:shadow-emerald-500/5"
    >
      <div className="w-14 h-14 rounded-2xl bg-emerald-600 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-3 text-zinc-900">{title}</h3>
      <p className="text-zinc-500 font-medium leading-relaxed">{desc}</p>
    </motion.div>
  );
}