"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Film, Monitor, Shield, TrendingUp, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="largeSmall"
        background="noise"
        cardStyle="gradient-mesh"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Work",          id: "features"},
        {
          name: "About",          id: "about"},
        {
          name: "Videos",          id: "videos"},
        {
          name: "Pricing",          id: "faq"},
        {
          name: "Contact",          id: "contact"},
      ]}
      brandName="EditStudio"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      background={{
        variant: "gradient-bars"}}
      title="I Turn Ideas Into Scroll-Stopping Videos"
      description="Professional video editing for brands, creators, and businesses. Fast delivery, high engagement, trend-focused edits."
      testimonials={[
        {
          name: "Sarah J.",          handle: "@sarah_brand",          testimonial: "Transformed our social engagement overnight. Incredible eye for detail.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/3d-plexus-background-with-connecting-lines-dots-network-communications_1048-12336.jpg?_wi=1",          imageAlt: "abstract tech digital background"},
        {
          name: "Mark D.",          handle: "@mark_tech",          testimonial: "Fast, professional, and understood our algorithm needs perfectly.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/scenes-young-vlogger-using-modern-technology-record-his-lifestyle-subscribers_482257-24890.jpg?_wi=1",          imageAlt: "abstract tech digital background"},
        {
          name: "Lara K.",          handle: "@lara_growth",          testimonial: "The best editor I've worked with. Professionalism at its peak.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/spectrum-flashes-coloured-light_23-2151792369.jpg?_wi=1",          imageAlt: "abstract tech digital background"},
        {
          name: "James T.",          handle: "@james_creative",          testimonial: "My YouTube channel growth has been insane since I hired them.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/strips-unrolled-film_23-2147852282.jpg?_wi=1",          imageAlt: "abstract tech digital background"},
        {
          name: "Elena R.",          handle: "@elena_prod",          testimonial: "Seamless communication and delivery. Highly recommended.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-team-coworkers-working-project_273609-16175.jpg?_wi=1",          imageAlt: "abstract tech digital background"},
      ]}
      buttons={[
        {
          text: "View My Work",          href: "#features"},
        {
          text: "Hire Me",          href: "#contact"},
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/3d-plexus-background-with-connecting-lines-dots-network-communications_1048-12336.jpg?_wi=2"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/alone-specialist-handsome-daydreaming-collar_1262-870.jpg",          alt: "Testimonial user 1"},
        {
          src: "http://img.b2bpic.net/free-photo/studio-portrait-serious-bearded-male-dressed-suit_613910-5596.jpg",          alt: "Testimonial user 2"},
        {
          src: "http://img.b2bpic.net/free-photo/portrait-bearded-black-man-wool-suit_613910-16435.jpg",          alt: "Testimonial user 3"},
        {
          src: "http://img.b2bpic.net/free-photo/portrait-confident-man-looking-photographer_23-2148398473.jpg",          alt: "Testimonial user 4"},
        {
          src: "http://img.b2bpic.net/free-photo/portrait-smiling-blonde-businesswoman-formal-dressed-isolated-dark-textured-background_613910-5399.jpg",          alt: "Testimonial user 5"},
      ]}
      avatarText="Trusted by 500+ creators"
      marqueeItems={[
        {
          type: "text-icon",          text: "Fast Turnaround",          icon: Zap,
        },
        {
          type: "text-icon",          text: "4K Quality",          icon: Monitor,
        },
        {
          type: "text-icon",          text: "Algorithm Optimized",          icon: TrendingUp,
        },
        {
          type: "text-icon",          text: "Storytelling Focused",          icon: Film,
        },
        {
          type: "text-icon",          text: "Brand Consistent",          icon: Shield,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={true}
      title="Crafting Stories That Engage"
      description="I focus on narrative flow and platform-specific editing to maximize viewer retention and build brand authority."
      bulletPoints={[
        {
          title: "Cinematic Pacing",          description: "Expertly cut clips to match rhythmic trends and audience attention spans."},
        {
          title: "Platform Strategy",          description: "Optimized for Instagram Reels, TikTok, and high-production YouTube promos."},
        {
          title: "Collaborative Workflow",          description: "Clear communication and fast turnaround to keep your content calendar steady."},
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/scenes-young-vlogger-using-modern-technology-record-his-lifestyle-subscribers_482257-24890.jpg?_wi=2"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="videos" data-section="videos">
    <FeatureCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Project Edit 01",          description: "Highlights reel from my recent work.",          videoSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DLVLSwB1oryQnkufUvgzFW2pGm/uploaded-1778062007796-xjqtnjf0.mp4"},
        {
          title: "Project Edit 02",          description: "Brand storytelling for corporate clients.",          videoSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DLVLSwB1oryQnkufUvgzFW2pGm/uploaded-1778062022336-3adwqnct.mp4"},
        {
          title: "Project Edit 03",          description: "Social media growth content highlights.",          videoSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DLVLSwB1oryQnkufUvgzFW2pGm/uploaded-1778062046602-t4lklh8n.mp4"}
      ]}
      title="My Featured Edits"
      description="Browse some of my favorite video editing projects."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Social Media Edits",          description: "Short-form content designed to grab attention in seconds.",          imageSrc: "http://img.b2bpic.net/free-photo/spectrum-flashes-coloured-light_23-2151792369.jpg?_wi=2"},
        {
          title: "Cinematic Brand Reels",          description: "Full-production quality stories that reflect brand excellence.",          imageSrc: "http://img.b2bpic.net/free-photo/strips-unrolled-film_23-2147852282.jpg?_wi=2"},
        {
          title: "",          description: "Edits that translate audience interest into measurable growth.",          imageSrc: "http://img.b2bpic.net/free-photo/young-team-coworkers-working-project_273609-16175.jpg?_wi=2"},
      ]}
      title="Core Editing Services"
      description="High-quality editing tailored to your brand's unique voice and style."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="opacity"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "1",          value: "500K+",          title: "Views Generated",          description: "Across client platforms.",          imageSrc: "http://img.b2bpic.net/free-photo/light-tunnel-background_53876-88807.jpg"},
        {
          id: "2",          value: "50+",          title: "Videos Edited",          description: "Diverse production formats.",          imageSrc: "http://img.b2bpic.net/free-photo/young-filmmakers-editing-film-content_482257-121431.jpg"},
        {
          id: "3",          value: "48hrs",          title: "Avg Turnaround",          description: "Fast and reliable service.",          imageSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design-smartphone_23-2150165978.jpg"},
      ]}
      title="Proven Impact"
      description="Numbers speak for themselves."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="Working with them was the best decision for our brand. The edits are not just videos, they are experiences."
      rating={5}
      author="Sanjay Kumar, Marketing Director"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-business-man-posing-with-crossed-arms_23-2149206526.jpg",          alt: "User 1"},
        {
          src: "http://img.b2bpic.net/free-photo/close-up-successful-entrepreneur_1098-3855.jpg",          alt: "User 2"},
        {
          src: "http://img.b2bpic.net/free-photo/portrait-handsome-man-glasses-sits-cafe-points-finger-laptop-screen-video-chats-connects_1258-314852.jpg",          alt: "User 3"},
        {
          src: "http://img.b2bpic.net/free-photo/portrait-waitress-standing-with-disposable-coffee-cup_107420-12313.jpg",          alt: "User 4"},
        {
          src: "http://img.b2bpic.net/free-photo/florist_23-2148013611.jpg",          alt: "User 5"},
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",          title: "How long does a typical project take?",          content: "Most projects take 48-72 hours depending on complexity."},
        {
          id: "2",          title: "Can you match a specific editing style?",          content: "Yes, I provide a sample edit based on your preferred benchmarks."},
        {
          id: "3",          title: "Do you offer revisions?",          content: "Yes, all standard packages include 2 rounds of edits."},
      ]}
      sideTitle="Questions?"
      sideDescription="Get answers about my process, pricing, and turnaround times."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain"}}
      tag="Let's Connect"
      title="Start Your Project"
      description="Ready to scale your content presence? Send a message and let's discuss your goals."
      imageSrc="http://img.b2bpic.net/free-photo/3d-geometric-abstract-background_1048-15986.jpg"
      inputPlaceholder="Your email address"
      buttonText="Get In Touch"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="EditStudio"
      columns={[
        {
          title: "Navigation",          items: [
            {
              label: "Portfolio",              href: "#features"},
            {
              label: "About",              href: "#about"},
            {
              label: "Videos",              href: "#videos"},
            {
              label: "Contact",              href: "#contact"},
          ],
        },
        {
          title: "Services",          items: [
            {
              label: "Social Media",              href: "#"},
            {
              label: "Promos",              href: "#"},
            {
              label: "Analytics",              href: "#"},
          ],
        },
      ]}
      copyrightText="© 2025 | EditStudio"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}