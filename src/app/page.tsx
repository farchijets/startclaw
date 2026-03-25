'use client';

import { useState } from 'react';
import {
  ChevronDown,
  Zap,
  Shield,
  Rocket,
  MessageSquare,
  Cpu,
  Clock,
  ArrowRight,
  CheckCircle,
  Users,
  Star,
  Menu,
  X,
} from 'lucide-react';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [email, setEmail] = useState('');
  const [deployed, setDeployed] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setDeployed(true);
      setEmail('');
      setTimeout(() => setDeployed(false), 3000);
    }
  };

  const features = [
    {
      icon: <Rocket className="w-8 h-8" />,
      title: 'One-Click Deploy',
      description: 'Deploy your OpenClaw agent instantly with zero configuration',
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: 'Auto-Scaling',
      description: 'Automatically scale resources based on demand',
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: '24/7 Uptime',
      description: '99.99% uptime SLA with automatic failover',
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: 'Multi-Channel',
      description: 'Connect WhatsApp, Telegram, Discord, Slack out of the box',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: '5000+ Skills',
      description: 'Pre-built integrations and automation templates',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Enterprise Security',
      description: 'SSL/TLS, OAuth, encryption, and compliance ready',
    },
  ];

  const plans = [
    {
      name: 'Starter',
      price: '$19',
      description: 'Perfect for getting started',
      features: [
        '1 instance',
        '2 CPU cores',
        '4GB RAM',
        '10GB storage',
        '5 integrations',
        'Community support',
        'Monthly uptime SLA',
      ],
      cta: 'Start Free Trial',
      popular: false,
    },
    {
      name: 'Pro',
      price: '$49',
      description: 'For growing teams',
      features: [
        '5 instances',
        '4 CPU cores',
        '8GB RAM',
        '50GB storage',
        '20 integrations',
        'Priority support',
        'Advanced analytics',
        'Custom domains',
        'Monthly uptime SLA',
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Business',
      price: '$149',
      description: 'For enterprises',
      features: [
        'Unlimited instances',
        '8 CPU cores',
        '16GB RAM',
        'Unlimited storage',
        'Unlimited integrations',
        'Dedicated support',
        'Advanced analytics',
        'Custom domains',
        'SLA guarantee',
        'Private deployment option',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      title: 'CEO, E-Commerce Solutions',
      image: '👩‍💼',
      text: 'StartClaw reduced our automation deployment time from weeks to minutes. Absolutely game-changing for our business.',
      rating: 5,
    },
    {
      name: 'Marcus Johnson',
      title: 'Founder, Digital Agency',
      image: '👨‍💼',
      text: 'The one-click deployment and multi-channel support saved us thousands in development costs. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Elena Rodriguez',
      title: 'Operations Manager, Tech Startup',
      image: '👩‍💻',
      text: 'Finally, a platform that makes AI automation accessible to non-technical teams. StartClaw is incredible.',
      rating: 5,
    },
  ];

  const faqs = [
    {
      question: 'What is OpenClaw and how does StartClaw help?',
      answer:
        'OpenClaw is an open-source AI automation framework. StartClaw is a hosting platform that eliminates the complexity of deploying and managing OpenClaw instances. With one click, we handle infrastructure, scaling, monitoring, and security so you can focus on building automations.',
    },
    {
      question: 'How quickly can I deploy an agent?',
      answer:
        'You can have a fully deployed, production-ready OpenClaw agent running in 60 seconds. Simply sign up, configure your agent settings and channel integrations, and click deploy. We handle all the backend infrastructure automatically.',
    },
    {
      question: 'Do you support custom integrations?',
      answer:
        'Yes! We support WhatsApp, Telegram, Discord, Slack, and Email out of the box. Additionally, our platform supports custom webhooks and API integrations, allowing you to connect virtually any service through OpenClaw.',
    },
    {
      question: 'What happens to my data if you have downtime?',
      answer:
        'We guarantee 99.99% uptime with automatic failover to redundant infrastructure. All data is encrypted at rest and in transit. We maintain automated backups every hour to prevent any data loss.',
    },
    {
      question: 'Can I migrate from another provider?',
      answer:
        'Absolutely! We provide free migration assistance for all plans. Our team will help you import your existing agents, configurations, and data. The migration is typically completed within 24 hours.',
    },
    {
      question: 'What kind of support do you offer?',
      answer:
        'Starter plans include community support via Discord. Pro plans get priority email/chat support with 2-hour response times. Business plans include dedicated account managers and phone support with guaranteed 1-hour response times.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-violet-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2 group cursor-pointer">
              <span className="text-2xl">🦀</span>
              <span className="text-xl font-bold gradient-text">StartClaw</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#features"
                className="text-gray-300 hover:text-violet-400 underline-animation"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="text-gray-300 hover:text-violet-400 underline-animation"
              >
                Pricing
              </a>
              <a
                href="#how-it-works"
                className="text-gray-300 hover:text-violet-400 underline-animation"
              >
                How It Works
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <button className="px-5 py-2 text-gray-300 hover:text-violet-400 transition-colors">
                Login
              </button>
              <button className="btn-primary">Get Started</button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg hover:bg-violet-500/10"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 border-t border-violet-500/20 space-y-3">
              <a
                href="#features"
                className="block px-4 py-2 text-gray-300 hover:bg-violet-500/10 rounded-lg"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="block px-4 py-2 text-gray-300 hover:bg-violet-500/10 rounded-lg"
              >
                Pricing
              </a>
              <a
                href="#how-it-works"
                className="block px-4 py-2 text-gray-300 hover:bg-violet-500/10 rounded-lg"
              >
                How It Works
              </a>
              <button className="w-full btn-primary">Get Started</button>
              <button className="w-full btn-secondary">Login</button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 z-10">
              <div className="inline-block">
                <span className="px-3 py-1 rounded-full bg-violet-500/20 border border-violet-500/50 text-violet-300 text-sm font-medium">
                  🚀 Deploy in 60 Seconds
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                <span className="gradient-text">Launch Your AI Agent</span>
                <br />
                <span className="text-white">in 60 Seconds</span>
              </h1>

              <p className="text-lg text-gray-400 leading-relaxed max-w-lg">
                One-click deployment for OpenClaw AI automation. Connect WhatsApp,
                Telegram, Discord, Slack, and more. Enterprise-grade hosting with
                99.99% uptime.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="btn-primary group">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5 inline-block ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="btn-secondary">
                  View Documentation
                </button>
              </div>

              <div className="pt-8 flex items-center space-x-8 text-sm">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span className="text-gray-300">No credit card required</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span className="text-gray-300">14-day free trial</span>
                </div>
              </div>
            </div>

            {/* Right - Terminal Animation */}
            <div className="relative h-96 hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 to-blue-600/20 rounded-xl blur-3xl" />

              <div className="relative glass rounded-xl overflow-hidden border border-violet-500/30 h-full">
                <div className="bg-black/50 px-4 py-3 border-b border-violet-500/20 flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="ml-auto text-xs text-gray-500">
                    deployment.sh
                  </span>
                </div>

                <div className="p-6 font-mono text-sm space-y-2 overflow-hidden h-full flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="text-cyan-400">
                      $ startclaw deploy --agent mybot
                    </div>
                    <div className="text-gray-500">
                      ✓ Validating configuration...
                    </div>
                    <div className="text-gray-500">
                      ✓ Building Docker image...
                    </div>
                    <div className="text-gray-500">
                      ✓ Uploading to registry...
                    </div>
                    <div className="text-gray-500 flex items-center space-x-2">
                      <span>
                        ◷ Deploying infrastructure...
                      </span>
                      <span className="spinner text-violet-400">⚙️</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-violet-500/20">
                    <div className="text-emerald-400 font-bold flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4" />
                      <span>Deployment successful!</span>
                    </div>
                    <div className="text-gray-500 text-xs mt-2">
                      Agent live at: https://mybot.startclaw.app
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-y border-violet-500/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-gray-400 text-sm font-medium mb-8">
            Trusted by 2000+ teams worldwide
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8">
            {[
              '⚡ TechVentures',
              '🎯 GrowthCo',
              '💼 Enterprise AI',
              '🚀 StartupHub',
              '🌟 Automation Pro',
            ].map((logo, i) => (
              <div
                key={i}
                className="flex items-center justify-center px-4 py-3 rounded-lg glass hover:border-violet-500/40 cursor-pointer transition-all"
              >
                <span className="text-gray-400 text-sm font-medium">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-violet-400 text-sm font-medium">
              POWERFUL FEATURES
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Everything you need to automate
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              StartClaw provides a complete platform for deploying and managing AI
              automation workflows at scale.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="glass p-6 rounded-xl border border-violet-500/20 hover:border-violet-500/40 card-hover group"
              >
                <div className="text-violet-400 mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-violet-400 text-sm font-medium">
              GETTING STARTED
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Three steps to automation
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Sign Up',
                description:
                  'Create a free StartClaw account and verify your email',
                icon: '📝',
              },
              {
                step: '02',
                title: 'Configure',
                description:
                  'Set up your agent, connect integrations, and define workflows',
                icon: '⚙️',
              },
              {
                step: '03',
                title: 'Deploy',
                description:
                  'Click deploy and your agent is live in 60 seconds',
                icon: '🚀',
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="glass p-8 rounded-xl border border-violet-500/20 h-full">
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <div className="text-violet-400 font-bold mb-2">
                    Step {item.step}
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>

                {i < 2 && (
                  <div className="hidden md:flex absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-violet-500" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-violet-400 text-sm font-medium">PRICING</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Simple, transparent pricing
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Choose the plan that fits your needs. All plans include a 14-day free
              trial.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`rounded-xl border transition-all duration-300 ${
                  plan.popular
                    ? 'glass border-violet-500/60 glow-effect transform scale-105 lg:scale-110'
                    : 'glass border-violet-500/20 hover:border-violet-500/40'
                }`}
              >
                {plan.popular && (
                  <div className="bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-center text-sm font-bold">
                    🌟 Most Popular
                  </div>
                )}

                <div className="p-8 space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                    <p className="text-gray-400 text-sm">{plan.description}</p>
                  </div>

                  <div>
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-gray-400 ml-2">/month</span>
                  </div>

                  <button
                    className={
                      plan.popular
                        ? 'btn-primary w-full'
                        : 'btn-secondary w-full'
                    }
                  >
                    {plan.cta}
                  </button>

                  <div className="space-y-3 pt-4 border-t border-violet-500/20">
                    {plan.features.map((feature, j) => (
                      <div
                        key={j}
                        className="flex items-start space-x-3 text-sm"
                      >
                        <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-400 text-sm mt-12">
            Need a custom plan for your enterprise? <span className="text-violet-400 cursor-pointer hover:underline">Contact sales</span>
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-violet-400 text-sm font-medium">
              TESTIMONIALS
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Loved by teams everywhere
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className="glass p-8 rounded-xl border border-violet-500/20 hover:border-violet-500/40 card-hover"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <span className="text-3xl">{testimonial.image}</span>
                  <div>
                    <p className="font-bold text-sm">{testimonial.name}</p>
                    <p className="text-gray-400 text-xs">{testimonial.title}</p>
                  </div>
                </div>

                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star
                      key={j}
                      className="w-4 h-4 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>

                <p className="text-gray-300 leading-relaxed">
                  "{testimonial.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-violet-400 text-sm font-medium">
              FREQUENTLY ASKED
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              You have questions?
            </h2>
            <p className="text-gray-400 mt-4">
              Get answers to common questions about StartClaw
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="glass border border-violet-500/20 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(i)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-violet-500/5 transition-colors"
                >
                  <span className="text-left font-semibold">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-violet-400 transition-transform ${
                      openFaqIndex === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openFaqIndex === i && (
                  <div className="px-6 py-4 border-t border-violet-500/20 text-gray-400">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="relative glass rounded-2xl border border-violet-500/30 p-12 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-blue-600/10" />

            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
                Ready to automate your business?
              </h2>
              <p className="text-gray-300 text-center mb-8 max-w-2xl mx-auto">
                Join 2000+ teams using StartClaw to deploy and manage AI automations
                at scale.
              </p>

              <form
                onSubmit={handleEmailSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-4 py-3 rounded-lg bg-black/40 border border-violet-500/30 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="btn-primary whitespace-nowrap"
                >
                  {deployed ? 'Check your email! ✓' : 'Start Free Trial'}
                </button>
              </form>

              <p className="text-gray-400 text-sm text-center mt-4">
                No credit card required. 14-day free trial.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-violet-500/10 bg-black/30 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-2xl">🦀</span>
                <span className="text-lg font-bold gradient-text">
                  StartClaw
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Launch your AI agent in 60 seconds.
              </p>
            </div>

            {/* Product */}
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-violet-400 transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-violet-400 transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-violet-400 transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-violet-400 transition-colors">
                    Changelog
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-violet-400 transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-violet-400 transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-violet-400 transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-violet-400 transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-violet-400 transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-violet-400 transition-colors">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-violet-400 transition-colors">
                    Security
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-violet-400 transition-colors">
                    Compliance
                  </a>
                </li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-bold mb-4">Social</h4>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-gray-400 hover:text-violet-400 transition-colors text-xl"
                >
                  𝕏
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-violet-400 transition-colors text-xl"
                >
                  𝓓
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-violet-400 transition-colors text-xl"
                >
                  Ⓛ
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-violet-400 transition-colors text-xl"
                >
                  Ⓖ
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-violet-500/10 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
              <p>&copy; 2026 StartClaw. All rights reserved.</p>
              <p>
                Built with <span className="text-red-500">❤</span> for builders
                everywhere
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
