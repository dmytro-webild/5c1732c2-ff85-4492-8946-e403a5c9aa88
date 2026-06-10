"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import TextAbout from '@/components/sections/about/TextAbout';
import { Facebook, Github, Linkedin, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="small"
        sizing="largeSmallSizeLargeTitles"
        background="floatingGradient"
        cardStyle="gradient-bordered"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Platform",
          id: "platform",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="AI Agent Pro"
      button={{
        text: "Get a Demo",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="AI Agent Pro"
      description="Automate complex workflows without the complexity. See your solution in action with immersive 3D visualization."
      buttons={[
        {
          text: "Explore the Platform",
          href: "#platform",
        },
      ]}
      buttonAnimation="opacity"
      imageSrc="http://img.b2bpic.net/free-photo/3d-rendering-futuristic-laptop_23-2151004300.jpg"
      imageAlt="Immersive 3D scene of an AI agent working within a complex software interface"
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      tag="About Our Solution"
      title="Empowering Enterprises with Intelligent Automation"
      buttons={[
        {
          text: "Learn More",
          href: "#features",
        },
      ]}
      buttonAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyOne
      useInvertedBackground={true}
      title="Intelligent Automation at Scale"
      description="Discover the core capabilities that make AI Agent Pro the leading solution for enterprise automation."
      tag="Key Features"
      accordionItems={[
        {
          id: "f1",
          title: "Advanced Workflow Automation",
          content: "Our AI agents handle complex, multi-step processes autonomously, reducing manual effort and human error. From data entry to customer service, automate anything.",
        },
        {
          id: "f2",
          title: "Seamless System Integration",
          content: "Connect with your existing CRM, ERP, and other critical business systems effortlessly. Our platform is built for interoperability, ensuring a smooth transition and unified data flow.",
        },
        {
          id: "f3",
          title: "Robust Security & Compliance",
          content: "We implement industry-leading encryption and adhere to strict compliance standards to protect your sensitive data. Trust in a secure environment for all your automated operations.",
        },
        {
          id: "f4",
          title: "Real-time Performance Monitoring",
          content: "Gain instant insights into your agents' performance, operational efficiency, and cost savings. Our intuitive dashboards provide the visibility you need for informed decisions.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/3d-character-emerging-from-smartphone_23-2151336532.jpg"
      imageAlt="Digital illustration of AI automating tasks"
      mediaAnimation="slide-up"
      mediaPosition="left"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "70%",
          description: "Reduction in operational costs",
        },
        {
          id: "m2",
          value: "99%",
          description: "Accuracy in data processing",
        },
        {
          id: "m3",
          value: "24/7",
          description: "Uninterrupted workflow execution",
        },
        {
          id: "m4",
          value: "3X",
          description: "Faster task completion",
        },
      ]}
      title="Tangible Results & Unmatched ROI"
      description="See the impact AI Agent Pro can have on your business's efficiency and bottom line."
      tag="Our Impact"
    />
  </div>

  <div id="platform" data-section="platform">
      <ProductCardTwo
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          brand: "Workflow Orchestration",
          name: "Visual Workflow Builder",
          price: "Interactive Demo",
          rating: 5,
          reviewCount: "50+ views",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-working-digital-monitors_23-2148910247.jpg",
          imageAlt: "Drag-and-drop workflow builder interface",
        },
        {
          id: "p2",
          brand: "Real-time Monitoring",
          name: "Agent Performance Dashboard",
          price: "Live View",
          rating: 5,
          reviewCount: "100+ views",
          imageSrc: "http://img.b2bpic.net/free-photo/young-company-analyst-office-watching-business-presentation-pc_482257-118998.jpg",
          imageAlt: "AI software dashboard with automation tasks",
        },
        {
          id: "p3",
          brand: "Data Management",
          name: "Intelligent Data Processing",
          price: "Feature Walkthrough",
          rating: 5,
          reviewCount: "75+ views",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-uses-ai-chat-interface-computer-chroma-key_482257-123047.jpg",
          imageAlt: "Dynamic section within AI platform's UI showing real-time data processing",
        },
        {
          id: "p4",
          brand: "Strategic Insights",
          name: "Advanced Analytics & Reporting",
          price: "Report Preview",
          rating: 5,
          reviewCount: "60+ views",
          imageSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150165975.jpg",
          imageAlt: "Conceptual screenshot of AI solution's analytics and reporting module",
        },
        {
          id: "p5",
          brand: "Communication",
          name: "Conversational AI Interface",
          price: "Try it Now",
          rating: 5,
          reviewCount: "80+ views",
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-middle-aged-woman-front-laptop-screen-online-teaching-concept_169016-25884.jpg",
          imageAlt: "Interactive demo of AI agent's natural language processing capabilities",
        },
        {
          id: "p6",
          brand: "Scalability",
          name: "Multi-Agent Collaboration Hub",
          price: "Explore Ecosystem",
          rating: 5,
          reviewCount: "45+ views",
          imageSrc: "http://img.b2bpic.net/free-photo/diverse-group-businesswomen-participate-remote-conference-call_482257-123725.jpg",
          imageAlt: "Overhead view of a virtual workspace within the AI platform",
        },
      ]}
      title="Explore the AI Agent Pro Platform"
      description="Dive into our interactive demos and visualize how our AI agents seamlessly integrate into your workflows."
      tag="Platform Showcase"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Johnson",
          role: "CTO, GlobalTech Corp",
          testimonial: "AI Agent Pro transformed our operations. The seamless automation and intelligent insights have significantly cut our costs and boosted productivity.",
          imageSrc: "http://img.b2bpic.net/free-photo/image-businesswoman-thinking-corporate-woman-looking-thoughtful-making-decision-standing-brown-suit-white-background_1258-123228.jpg",
          imageAlt: "Sarah Johnson, CTO",
        },
        {
          id: "t2",
          name: "Michael Chen",
          role: "VP Operations, Innovate Solutions",
          testimonial: "The integration was surprisingly smooth, and the ROI was clear within months. AI Agent Pro is a game-changer for complex workflows.",
          imageSrc: "http://img.b2bpic.net/free-photo/brigadier-general-conducing-anti-terrorism-operations-federal-monitoring-room_482257-110733.jpg",
          imageAlt: "Michael Chen, VP Operations",
        },
        {
          id: "t3",
          name: "Emily Rodriguez",
          role: "Product Manager, Apex Innovations",
          testimonial: "We needed a solution that was powerful yet easy to use. AI Agent Pro delivered on all fronts, empowering our teams to achieve more.",
          imageSrc: "http://img.b2bpic.net/free-photo/bearded-male-eyeglasses-with-tattoo-his-arm-sits-chair-using-tablet-pc_613910-12187.jpg",
          imageAlt: "Emily Rodriguez, Product Manager",
        },
        {
          id: "t4",
          name: "David Kim",
          role: "Lead Software Engineer, Nexus Labs",
          testimonial: "From a technical standpoint, the platform's architecture is robust and highly scalable. It's a developer's dream to integrate with.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-startup-team-celebrating-milestone-after-company-goes-public-through-ipo_482257-125558.jpg",
          imageAlt: "David Kim, Lead Software Engineer",
        },
        {
          id: "t5",
          name: "Jessica Lee",
          role: "Head of Data Science, Quantum Insights",
          testimonial: "The accuracy of the AI agents in handling diverse datasets is unparalleled. It's truly intelligent automation that delivers reliable results.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-person-working-while-standing_23-2148961755.jpg",
          imageAlt: "Jessica Lee, Head of Data Science",
        },
        {
          id: "t6",
          name: "Robert Brown",
          role: "CEO, Enterprise Innovations",
          testimonial: "Our strategic vision for automation has been fully realized with AI Agent Pro. It’s an indispensable partner for driving efficiency and innovation.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-man-cheerful-walking-concept_53876-42819.jpg",
          imageAlt: "Robert Brown, CEO",
        },
      ]}
      title="Hear From Our Valued Partners"
      description="Our clients trust AI Agent Pro to deliver exceptional results and transformative efficiency."
      tag="Client Success Stories"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Synergy Dynamics",
        "Quantify AI",
        "Apex Automata",
        "Nexus Cloud",
        "InsightFlow",
        "Streamline Solutions",
        "Cognito Labs",
      ]}
      title="Trusted by Industry Leaders"
      description="Our AI solutions are adopted by top enterprises to drive their digital transformation."
      tag="Our Partners"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq1",
          title: "How does AI Agent Pro ensure data security?",
          content: "We employ AES-256 encryption, multi-factor authentication, and regular security audits. Our platform is compliant with ISO 27001, SOC 2 Type II, and GDPR standards to ensure your data is always protected.",
        },
        {
          id: "faq2",
          title: "What kind of workflows can be automated?",
          content: "AI Agent Pro is designed for versatile automation, from repetitive administrative tasks and data processing to complex decision-making processes and customer support interactions across various departments.",
        },
        {
          id: "faq3",
          title: "Is technical expertise required for implementation?",
          content: "Our platform features a low-code/no-code interface for workflow building, making it accessible for business users. We also provide comprehensive training and dedicated support for technical teams during implementation.",
        },
        {
          id: "faq4",
          title: "How quickly can we see ROI?",
          content: "Many of our clients report significant ROI within the first 3-6 months due to reduced operational costs, increased efficiency, and improved data accuracy. Our onboarding includes a tailored ROI projection.",
        },
        {
          id: "faq5",
          title: "Can AI Agent Pro integrate with legacy systems?",
          content: "Yes, our flexible API and extensive connector library allow seamless integration with both modern cloud platforms and various legacy systems, ensuring compatibility with your existing IT infrastructure.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find answers to common questions about AI Agent Pro, its capabilities, and integration."
      tag="Need Answers?"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "downward-rays-animated",
      }}
      tag="Get Started"
      title="Ready to Transform Your Operations?"
      description="Connect with our experts to discuss your automation needs and schedule a personalized demo of AI Agent Pro."
      inputPlaceholder="Enter your work email"
      buttonText="Request a Demo"
      termsText="By clicking Request a Demo, you agree to our Terms of Service and Privacy Policy."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="AI Agent Pro"
      copyrightText="© 2024 AI Agent Pro. All rights reserved."
      socialLinks={[
        {
          icon: Facebook,
          href: "#",
          ariaLabel: "Facebook",
        },
        {
          icon: Twitter,
          href: "#",
          ariaLabel: "Twitter",
        },
        {
          icon: Linkedin,
          href: "#",
          ariaLabel: "LinkedIn",
        },
        {
          icon: Github,
          href: "#",
          ariaLabel: "GitHub",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
