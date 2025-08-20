import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Upload, MessageSquare, Zap, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function Landing() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Upload,
      title: 'Multi-Format Upload',
      description: 'Upload PDFs, CSV files, text content, and import websites seamlessly',
    },
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Advanced AI processes your content to understand context and meaning',
    },
    {
      icon: MessageSquare,
      title: 'Intelligent Chat',
      description: 'Ask questions about your content and get instant, accurate responses',
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Get answers in seconds with our optimized vector database technology',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Logo/Brand */}
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
            <Brain className="w-6 h-6 text-primary" />
            <span className="text-lg font-semibold gradient-text">Kamisama</span>
          </div>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
              Transform Your Content Into
              <span className="gradient-text block">Intelligent Conversations</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Upload documents, data, and content. Ask questions. Get intelligent answers powered by advanced AI that truly understands your information.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={() => navigate('/create-collection')}
              size="lg"
              className="bg-primary hover:bg-primary/90 px-8 py-6 text-lg font-semibold glow-effect group"
            >
              Get Started
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            {/* <Button
              variant="outline"
              size="lg"
              className="px-8 py-6 text-lg border-border/50 hover:border-primary/50"
            >
              Learn More
            </Button> */}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-12 border-t border-border/50">
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">3+</div>
              <div className="text-sm text-muted-foreground">File Formats</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">∞</div>
              <div className="text-sm text-muted-foreground">Vector Storage</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">
                <Sparkles className="w-8 h-8 mx-auto text-accent" />
              </div>
              <div className="text-sm text-muted-foreground">AI Powered</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20 border-t border-border/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Powerful Features for <span className="gradient-text">Smart Content</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to transform static content into dynamic, queryable knowledge
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="glass-card p-6 text-center group hover:scale-105 transition-transform">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/30 px-6 py-8">
        <div className="max-w-6xl mx-auto text-center text-muted-foreground">
          <p>&copy; 2025.</p>
        </div>
      </footer>
    </div>
  );
}