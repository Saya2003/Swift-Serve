import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom"; // Link is already imported, perfect!
import {
  Zap,
  Bot,
  Tag,
  TrendingUp,
  Users,
  MessageSquare,
  BarChart3,
  Database,
  Brain,
  RefreshCw,
  CheckCircle2,
  ArrowRight,
  AlertTriangle
} from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const Index = () => {
  const features = [
    {
      icon: Bot,
      title: "AI Chatbot Support",
      description: "Instant resolution for FAQs and common requests with intelligent conversation flow."
    },
    {
      icon: Tag,
      title: "Smart Ticketing",
      description: "Auto-prioritization and routing to the correct technician based on AI analysis."
    },
    {
      icon: Brain,
      title: "Predictive Issue Detection",
      description: "Identifies data patterns to flag potential future issues before they escalate."
    },
    {
      icon: BarChart3,
      title: "Performance Dashboard",
      description: "Visual insights into service efficiency, SLAs, and operational bottlenecks."
    },
    {
      icon: Database,
      title: "Knowledge Base Integration",
      description: "Auto-suggests solutions from past tickets and comprehensive documentation."
    },
    {
      icon: MessageSquare,
      title: "Multi-Channel Support",
      description: "Works seamlessly across email, chat, WhatsApp, and Slack platforms."
    }
  ];

  const usps = [
    {
      icon: Zap,
      title: "Proactive IT Support",
      description: "AI identifies recurring issues before they escalate, shifting from reactive firefighting to predictive maintenance."
    },
    {
      icon: Bot,
      title: "Instant Customer Response",
      description: "Chatbot delivers instant resolutions, drastically cutting customer wait times."
    },
    {
      icon: RefreshCw,
      title: "Smart Ticket Routing",
      description: "Automatic categorization, prioritization, and assignment to the right technician."
    },
    {
      icon: CheckCircle2,
      title: "Seamless Integration",
      description: "Easy connection with popular ITSM/MSP tools via REST APIs and Webhooks."
    }
  ];

  const techStack = [
    { category: "Frontend", items: "React.js / Next.js" },
    { category: "Backend", items: "Node.js / Express" },
    { category: "Database", items: "Supabase" },
    { category: "AI/ML", items: "OpenAI API" },
    { category: "Chatbot", items: "OpenAI's GPT-3.5-turbo model for generating AI responses" },
    { category: "Cloud", items: "Netlify" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-lg border-b border-border z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-6 h-6 text-accent" />
              <span className="text-xl font-bold gradient-primary bg-clip-text text-transparent">Swift Serve</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-sm font-medium hover:text-accent transition-smooth">Home</a>
              <a href="#problem" className="text-sm font-medium hover:text-accent transition-smooth">Problem</a>
              <a href="#solution" className="text-sm font-medium hover:text-accent transition-smooth">Solution</a>
              <a href="#features" className="text-sm font-medium hover:text-accent transition-smooth">Features</a>
              <a href="#architecture" className="text-sm font-medium hover:text-accent transition-smooth">Architecture</a>
              <Button size="sm" className="bg-accent hover:bg-accent/90 text-white">
                Live Demo
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-90" />
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            mixBlendMode: 'overlay'
          }}
        />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-accent/20 text-accent border-accent/30 hover:bg-accent/30">
              AI-Powered Service Efficiency Platform
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Swift Serve: Proactive IT Service.<br />
              <span className="text-accent">Instant Results.</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-8 leading-relaxed">
              The AI-Powered Service Efficiency Platform that transforms reactive support into intelligent, 
              predictive operations for MSPs and IT teams.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white px-8 py-3">
                Get Started
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary px-8 py-3">
                Live Demo
              </Button>
            </div>
            <div className="mt-8 text-white/60 text-sm">
              Team Swift Serve | Led by Saya Mubiana
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
              Stop Firefighting. <span className="text-accent">Start Predicting.</span>
            </h2>
          <div className="grid md:grid-cols-2 gap-6 mt-12 place-items-center mx-auto max-w-4xl">
              <Card className="p-8 border-2 hover:border-accent transition-smooth">
                <h3 className="text-2xl font-bold mb-4 text-destructive">The Problem</h3>
                <p className="text-muted-foreground leading-relaxed">
                  MSPs and IT teams are buried under rising workloads and inefficient tools, 
                  leading to delays, reactive support, and reduced customer satisfaction. 
                  This manual burden impacts service quality and team morale.
                </p>
              </Card>
              <Card className="p-8 border-2 hover:border-accent transition-smooth gradient-accent text-white">
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="leading-relaxed">
                  To introduce AI-powered automation into every step of the IT service delivery process, 
                  dramatically reducing manual effort, improving response times, and enhancing customer satisfaction.
                </p>
              </Card>
            </div>
            </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Intelligent Service Delivery. <span className="text-accent">Simplified.</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
              An integrated platform featuring smart ticketing, predictive support, and intelligent chatbots 
              to assist both customers and IT teams.
            </p>
          <div className="grid md:grid-cols-3 gap-6 mt-12 justify-center mx-auto max-w-4xl">
              <Card className="p-6 text-center hover:shadow-accent transition-smooth">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold mb-2">AI + Automation Core</h3>
                <p className="text-sm text-muted-foreground">
                  Embeds AI to fundamentally reduce manual workload
                </p>
              </Card>
              <Card className="p-6 text-center hover:shadow-accent transition-smooth">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold mb-2">Proactive Support</h3>
                <p className="text-sm text-muted-foreground">
                  Solve problems before customers are aware
                </p>
              </Card>
              <Card className="p-6 text-center hover:shadow-accent transition-smooth">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold mb-2">Unified Improvement</h3>
                <p className="text-sm text-muted-foreground">
                  Simultaneous benefits for customers and teams
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* USP Section */}
      <section className="py-20 gradient-primary text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
              Why Swift Serve? The Proactive Edge.
            </h2>
            <p className="text-xl text-center mb-12 text-white/80">
              The first-of-its-kind platform to combine chatbot, ticket automation,
              and predictive insights in one seamless solution.
            </p>
            <div className="grid md:grid-cols-2 gap-6 justify-center mx-auto max-w-4xl">
              {usps.map((usp, index) => (
                <Card key={index} className="p-6 bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/15 transition-smooth">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                        <usp.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{usp.title}</h3>
                      <p className="text-white/80 leading-relaxed">{usp.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
              Platform Features Built for <span className="text-accent">Efficiency</span>
            </h2>
            <p className="text-xl text-center text-muted-foreground mb-12">
              Every feature designed to reduce response time and increase first-contact resolution
            </p>
          <div className="grid md:grid-cols-3 gap-6 justify-center mx-auto max-w-4xl">
              {features.map((feature, index) => {
                const isChatbotCard = feature.title === "AI Chatbot Support";
                const isTicketingCard = feature.title === "Smart Ticketing";
                const isPredictiveCard = feature.title === "Predictive Issue Detection"; 

                const cardContent = (
                  <Card className="p-6 h-full hover:shadow-lg hover:border-accent transition-smooth flex flex-col">
                    <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                      <feature.icon className="w-7 h-7 text-accent" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed flex-grow">{feature.description}</p>
                  </Card>
                );

                // Use Link for cards that should navigate
                if (isChatbotCard) return <Link to="/chat" key={index} className="h-full">{cardContent}</Link>;
                // Use Link to the /tickets list page
                if (isTicketingCard) return <Link to="/tickets" key={index} className="h-full">{cardContent}</Link>;
                // ADDED: Use Link to the /predictions dashboard page
                if (isPredictiveCard) return <Link to="/predictions" key={index} className="h-full">{cardContent}</Link>; 
                
                return <div key={index} className="h-full">{cardContent}</div>;
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Predictive Insights Section */}
      <section id="predictive-insights" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
              Predictive Insights: <span className="text-accent">Stay Ahead</span>
            </h2>
            <p className="text-xl text-center text-muted-foreground mb-12">
              Leverage AI to predict and prevent IT issues before they impact your customers.
            </p>
            <div className="grid md:grid-cols-3 gap-6 justify-center mx-auto mb-12">
              <Card className="p-6 text-center hover:shadow-accent transition-smooth">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold mb-2">Real-time Analysis</h3>
                <p className="text-sm text-muted-foreground">
                  Continuous monitoring of ticket patterns to identify emerging issues
                </p>
              </Card>
              <Card className="p-6 text-center hover:shadow-accent transition-smooth">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold mb-2">Severity-based Alerts</h3>
                <p className="text-sm text-muted-foreground">
                  Prioritized notifications for high, medium, and low-risk predictions
                </p>
              </Card>
              <Card className="p-6 text-center hover:shadow-accent transition-smooth">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-bold mb-2">Proactive Resolution</h3>
                <p className="text-sm text-muted-foreground">
                  Take action on predictions to resolve issues before they escalate
                </p>
              </Card>
            </div>
            <div className="text-center">
              <Link to="/predictions">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white px-8 py-3">
                  View Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
              The Engine Behind the <span className="text-accent">Speed</span>
            </h2>
            <Card className="p-8 mt-12 bg-gradient-to-br from-primary/5 to-accent/5">
              <h3 className="text-2xl font-bold mb-8 text-center">System Architecture</h3>
              <div className="flex flex-col gap-4 text-center">
                <div className="flex items-center justify-center gap-3">
                  <Badge variant="outline" className="text-base py-2 px-4">Customer Channels</Badge>
                  <ArrowRight className="text-accent" />
                  <Badge className="text-base py-2 px-4 bg-accent">AI Chatbot Layer</Badge>
                </div>
                <ArrowRight className="text-accent mx-auto rotate-90" />
                <div className="flex items-center justify-center gap-3">
                  <Badge variant="outline" className="text-base py-2 px-4">Smart Ticketing Engine</Badge>
                  <RefreshCw className="text-accent w-5 h-5" />
                  <Badge variant="outline" className="text-base py-2 px-4">Knowledge Base</Badge>
                </div>
                <ArrowRight className="text-accent mx-auto rotate-90" />
                <div className="flex items-center justify-center gap-3">
                  <Badge className="text-base py-2 px-4 bg-primary">Unified Dashboard</Badge>
                  <RefreshCw className="text-accent w-5 h-5" />
                  <Badge variant="outline" className="text-base py-2 px-4">Predictive Analytics</Badge>
                </div>
                <ArrowRight className="text-accent mx-auto rotate-90" />
                <div className="flex items-center justify-center gap-3">
                  <Badge variant="outline" className="text-base py-2 px-4">IT Agents</Badge>
                  <Users className="text-accent" />
                  <Badge variant="outline" className="text-base py-2 px-4">Managers</Badge>
                </div>
              </div>
            </Card>

            <div className="mt-12">
              <h3 className="text-2xl font-bold text-center mb-8">Technology Stack</h3>
            <div className="grid md:grid-cols-3 gap-6 justify-center mx-auto max-w-4xl">
                {techStack.map((tech, index) => (
                  <Card key={index} className="p-4 text-center">
                    <div className="font-bold text-accent mb-2">{tech.category}</div>
                    <div className="text-sm text-muted-foreground">{tech.items}</div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hackathon Submission Footer */}
      <footer className="py-16 bg-primary text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Hackathon Submission Overview</h2>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div>
                <h3 className="font-bold mb-2 text-accent">Team</h3>
                <p>Swift Serve</p>
              </div>
              <div>
                <h3 className="font-bold mb-2 text-accent">Problem</h3>
                <p>Inefficient MSP/IT workflows leading to reactive support</p>
              </div>
              <div>
                <h3 className="font-bold mb-2 text-accent">Idea</h3>
                <p>AI-powered Service Efficiency Platform</p>
              </div>
              <div>
                <h3 className="font-bold mb-2 text-accent">USP</h3>
                <p>Unified platform combining Chatbot, Automation, and Predictive Insights</p>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-white/20">
              <p className="text-white/60">
                © 2025 Swift Serve. Built with innovation for the future of IT service delivery.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;