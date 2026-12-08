export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  coverImage: string;
  publishedAt: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
}

export const POSTS: Post[] = [
  {
    id: "1",
    slug: "from-entertainment-to-corporate-institution",
    title: "From Entertainment & Skits to a Corporate Institution: The Late Bloomers Journey",
    excerpt:
      "What began as a platform for skits, entertainment and parties evolved into a registered corporate network operating across media, events, talent management and impact.",
    category: "Our Story",
    coverImage: "/images/post-1.png",
    publishedAt: "25 October 2026",
    readTime: "6 min read",
    author: {
      name: "Master Andy Kofi Kaiser",
      role: "CEO & Founder",
      avatar: "/images/andy-kofi-kaiser.jpg",
    },
    content: [
      "The Late Bloomers Network began as a platform focused on skits, entertainment and parties. It was the starting point of a journey that would eventually grow beyond entertainment into something much bigger and far more enduring.",
      "Over time, our vision evolved. What started as a platform for creating entertainment and bringing people together began to take a new direction, with a greater focus on media, events, talent management, recognition and impact-driven initiatives.",
      "This transformation marked a new chapter in the organisation’s journey. The Late Bloomers Network began developing platforms that celebrate achievement, create opportunities, connect people and organisations, and bring meaningful ideas to life.",
      "Today, The Late Bloomers Network is a registered organisation bringing together diverse projects and initiatives under one corporate identity. Its work spans awards and recognition programmes, conferences and summits, digital content, creative services, talent development and community impact through initiatives such as Bloom Care Foundation.",
      "As we continue to grow across Africa and internationally, our focus remains on building credible platforms, fostering strategic partnerships and creating opportunities that extend beyond entertainment. Growth is a continuous process—and with consistent effort and the right vision, ideas transform into institutions with lasting value.",
    ],
  },
  {
    id: "2",
    slug: "recognising-african-excellence-inside-our-flagship-awards",
    title: "Recognising African Excellence: Inside Our 9 Flagship Awards & Summits",
    excerpt:
      "From the Elite 40 Excellence Awards to the Global Business and Leadership Summit, discover how we build credible platforms celebrating achievement.",
    category: "Awards & Recognition",
    coverImage: "/images/awards-gala.jpg",
    publishedAt: "24 October 2026",
    readTime: "7 min read",
    author: {
      name: "Events & Recognition Desk",
      role: "Corporate Events Division",
      avatar: "/images/author-arlene.png",
    },
    content: [
      "Recognition is more than receiving a trophy—it is validation, visibility, and an open door to new collaborative horizons. At The Late Bloomers Network, we design structured recognition platforms that honour genuine excellence across commerce, public leadership, creative arts, and social enterprise.",
      "Our portfolio currently encompasses nine flagship platforms, each addressing a unique community of achievers:",
      "1. Elite Achievement Awards: Honouring trailblazers and high-impact leaders.\n2. Elite 40 Excellence Awards: Spotlighting emerging leaders under 40 shaping Africa’s future.\n3. Ghana Business & Innovative Awards: Celebrating enterprise excellence and homegrown innovation.\n4. Outstanding Eminence Awards: Honouring lifetime service and corporate distinction.\n5. Ghana Ace Awards: Commending standout creative arts, media, and commerce talents.\n6. Africa Business & Entrepreneurship Awards: Driving pan-African trade and entrepreneurship.\n7. Women Artistry Excellence Awards: Celebrating female creators, innovators, and cultural icons.\n8. The Next Gen Summit: Fostering youth entrepreneurship, leadership, and mentorship.\n9. Global Business and Leadership Summit: Connecting international investors, policymakers, and African executives.",
      "Whether you are planning an executive conference or seeking to partner on our upcoming summits, our team coordinates concept development, publicity, and world-class execution.",
    ],
  },
  {
    id: "3",
    slug: "seeds-of-hope-acts-of-love-bloom-care-foundation",
    title: "Seeds of Hope, Acts of Love: How Bloom Care Foundation Champions Communities",
    excerpt:
      "Dedicated to vulnerable children, educational support, and girls' menstrual health welfare. Practical compassion turning into measurable community impact.",
    category: "Bloom Care Foundation",
    coverImage: "/images/bloom-care.jpg",
    publishedAt: "22 October 2026",
    readTime: "5 min read",
    author: {
      name: "Bloom Care Outreach Team",
      role: "Social Impact Initiative",
      avatar: "/images/author-ralph.png",
    },
    content: [
      "Bloom Care Foundation is a registered social-impact initiative under The Late Bloomers Network, carrying the mission motto: 'Seeds of Hope, Acts of Love'. We believe that every child deserves an opportunity to learn, grow and build a better future.",
      "Our work focuses on five core pillars: supporting vulnerable and street-connected children, providing educational assistance and school supplies to underserved classrooms, promoting girls’ welfare through sanitary pad distributions and menstrual hygiene education, offering youth mentorship, and leading grassroots community outreach.",
      "Menstrual health education remains a particularly urgent focal point. No young girl should have to miss school or feel hindered because of a lack of basic hygiene supplies. Through our donation campaigns, we ensure dignity, confidence, and uninterrupted schooling.",
      "Meaningful change requires collective effort. We welcome donors, corporate partners, and passionate volunteers to join us. Together, we turn compassion into structured, lasting positive change.",
    ],
  },
  {
    id: "4",
    slug: "media-and-digital-content-production-in-africa",
    title: "Media & Digital Content Production: Amplifying Authentic African Stories",
    excerpt:
      "How video production, personality interviews, and corporate storytelling connect brands, creatives, and audiences across the continent.",
    category: "Media & Services",
    coverImage: "/images/media-production.jpg",
    publishedAt: "20 October 2026",
    readTime: "6 min read",
    author: {
      name: "Creative Media Team",
      role: "Digital Production Lead",
      avatar: "/images/author-marcus.jpg",
    },
    content: [
      "In a fast-moving digital world, the ability to articulate your story with cinematic clarity and emotional resonance is what separates memorable brands from the noise. The Late Bloomers Network partners with businesses, cultural leaders, and institutions to produce high-calibre digital content.",
      "Our services range from corporate and promotional video production to personality interviews, event photography, live coverage, and full social media campaigns.",
      "By combining strategic communication with cutting-edge visual craft, we help brands convey their core values, expand audience engagement, and build lasting credibility across African and global markets.",
    ],
  },
  {
    id: "5",
    slug: "empowering-creative-talents-and-young-visionaries",
    title: "Empowering Creative Talents & Young Visionaries Across Africa",
    excerpt:
      "Identifying emerging voices, personal branding, portfolio positioning, and connecting talented individuals with life-changing opportunities.",
    category: "Talent Management",
    coverImage: "/images/talent-management.jpg",
    publishedAt: "18 October 2026",
    readTime: "5 min read",
    author: {
      name: "Talent Management Desk",
      role: "Creative Development",
      avatar: "/images/author-sophia.jpg",
    },
    content: [
      "Africa is rich with extraordinary raw creative and entrepreneurial talent. However, talent alone without professional positioning, strategic networking, and structured management frequently struggles to reach its full potential.",
      "The Late Bloomers Network welcomes creatives, media personalities, keynote speakers, and founders into a curated talent ecosystem. We assist with profile development, portfolio building, personal branding, media publicity coordination, and formal representation.",
      "Through our network of summits, media platforms, and corporate partners, we create sustainable bridges connecting ambitious talents directly to high-visibility opportunities.",
    ],
  },
  {
    id: "6",
    slug: "master-andy-kofi-kaiser-on-vision-resilience-and-impact",
    title: "Master Andy Kofi Kaiser on Vision, Resilience, and Continuous Growth",
    excerpt:
      "CEO and Founder Master Andy Kofi Kaiser reflects on building sustainable institutions, fostering strategic partnerships, and serving people.",
    category: "Leadership",
    coverImage: "/images/post-6.jpg",
    publishedAt: "15 October 2026",
    readTime: "8 min read",
    author: {
      name: "Master Andy Kofi Kaiser",
      role: "CEO & Founder",
      avatar: "/images/andy-kofi-kaiser.jpg",
    },
    content: [
      "When we started with skits and entertainment events, our primary joy was bringing smiles to people and gathering communities together. But as I reflected deeply on the potential of our youth and the challenges across our industries, I realized that entertainment was only the foundation of a much wider canvas.",
      "True leadership is the willingness to let your vision mature. We embraced the discipline needed to build a registered corporate institution: establishing governance, creating high-standard awards, investing in digital production, and launching Bloom Care Foundation to directly serve vulnerable children and underserved schools.",
      "My philosophy has always been simple: Growth is a continuous process. If you stay committed to excellence, uphold integrity, and build genuine partnerships, the right opportunities will always emerge. The Late Bloomers Network is proof that with faith, discipline, and hard work, any humble beginning can blossom into an institution of continental pride.",
    ],
  },
];
