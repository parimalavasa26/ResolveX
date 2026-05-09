import React from 'react';
import { 
  Zap, 
  MessageSquare, 
  Map as MapIcon, 
  Shield, 
  PieChart, 
  Mic
} from 'lucide-react';

const features = [
  {
    title: "Multimodal Submission",
    description: "Report issues via text, voice, images, or video. Our AI extracts details instantly.",
    icon: Mic,
    color: "bg-blue-500",
    textColor: "text-blue-500"
  },
  {
    title: "AI Smart Routing",
    description: "Automatic categorization and routing to the right department in seconds.",
    icon: Zap,
    color: "bg-amber-500",
    textColor: "text-amber-500"
  },
  {
    title: "Interactive Heatmaps",
    description: "Visualize city-wide issues with real-time severity heatmaps and clustering.",
    icon: MapIcon,
    color: "bg-emerald-500",
    textColor: "text-emerald-500"
  },
  {
    title: "Fraud Detection",
    description: "Advanced AI verifies image authenticity and detects deepfakes or spam.",
    icon: Shield,
    color: "bg-purple-500",
    textColor: "text-purple-500"
  },
  {
    title: "Predictive Analytics",
    description: "Predict potential civic issues before they happen using historical data.",
    icon: PieChart,
    color: "bg-pink-500",
    textColor: "text-pink-500"
  },
  {
    title: "Agentic Follow-ups",
    description: "AI agents automatically follow up with departments and update citizens.",
    icon: MessageSquare,
    color: "bg-cyan-500",
    textColor: "text-cyan-500"
  }
];

const Features = () => {
  return (
    <section id="features" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-brand-primary font-bold tracking-widest text-sm mb-3">FEATURES</h2>
          <h3 className="text-4xl font-bold mb-4">Empowering Governance with AI</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            ResolveX uses state-of-the-art agentic AI to bridge the gap between citizens and administration.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              style={{ animation: `fadeSlideUp 0.5s ease both`, animationDelay: `${index * 80}ms` }}
              className="p-8 rounded-3xl bg-background border border-border hover:border-brand-primary/50 hover:shadow-lg transition-all group"
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.color} bg-opacity-10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-7 h-7 ${feature.textColor}`} />
              </div>
              <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default Features;
