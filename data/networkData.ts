export interface CoreValue {
  number: number;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  features?: string[];
  cta: string;
  ctaAction: "event" | "talent" | "project" | "impact" | "contact";
  image: string;
}

export interface AwardItem {
  id: string;
  title: string;
  category: "Award" | "Summit";
  description: string;
  focus: string;
  image?: string;
  featured?: boolean;
}

export interface FoundationFocusArea {
  id: string;
  number: number;
  title: string;
  description: string;
  image: string;
}

export const COMPANY_INFO = {
  name: "The Late Bloomers Network",
  tagline: "Creativity, Excellence, Collaboration & Lasting Impact",
  intro:
    "The Late Bloomers Network is a registered corporate network operating across media, events, talent management, creative services and impact-driven initiatives. Through our diverse projects and collaborations, we create platforms that recognise excellence, connect people and organisations, develop talent, share stories and turn ideas into meaningful opportunities.",
  visionStatement:
    "Our work is driven by creativity, professionalism and a commitment to building initiatives that create lasting value across Africa and internationally.",
  story: [
    "The Late Bloomers Network began as a platform focused on skits, entertainment and parties. It was the starting point of a journey that would eventually grow beyond entertainment into something much bigger.",
    "Over time, the vision evolved. What started as a platform for creating entertainment and bringing people together began to take a new direction, with a greater focus on media, events, talent management, recognition and impact-driven initiatives.",
    "This transformation marked a new chapter in the organisation’s journey. The Late Bloomers Network began developing platforms that celebrate achievement, create opportunities, connect people and organisations, and bring meaningful ideas to life.",
    "Today, The Late Bloomers Network is a registered organisation bringing together diverse projects and initiatives under one corporate identity. Its work spans awards and recognition programmes, conferences and summits, digital content, creative services, talent development and community impact through initiatives such as Bloom Care Foundation.",
    "As the organisation continues to grow, its focus remains on building credible platforms, fostering strategic partnerships and creating opportunities that extend beyond entertainment. With ambitions to expand its reach across Africa and internationally, The Late Bloomers Network is committed to building a lasting institution driven by creativity, excellence, collaboration and impact.",
  ],
};

export const CORE_VALUES: CoreValue[] = [
  {
    number: 1,
    title: "Excellence",
    description: "We strive for high standards in every project, service and partnership we undertake.",
  },
  {
    number: 2,
    title: "Creativity & Innovation",
    description: "We embrace fresh ideas and new approaches to create meaningful opportunities.",
  },
  {
    number: 3,
    title: "Integrity",
    description: "We uphold honesty, transparency and accountability in our decisions and relationships.",
  },
  {
    number: 4,
    title: "Impact",
    description: "We focus on initiatives that create value and make a positive difference in people’s lives and communities.",
  },
  {
    number: 5,
    title: "Collaboration",
    description: "We believe in building strong partnerships and working together to achieve shared goals.",
  },
  {
    number: 6,
    title: "Professionalism",
    description: "We approach our work with commitment, discipline and respect for the people and organisations we serve.",
  },
  {
    number: 7,
    title: "Empowerment",
    description: "We create platforms that help individuals, talents, businesses and communities grow and reach their potential.",
  },
  {
    number: 8,
    title: "Growth & Opportunity",
    description: "We believe in recognising potential, nurturing development and creating room for people and ideas to flourish.",
  },
];

export const LEADERSHIP = {
  name: "MASTER ANDY KOFI KAISER",
  title: "CEO & Founder",
  bio: [
    "Master Andy Kofi Kaiser is a Ghanaian entrepreneur, media and events organiser, and creative visionary whose work centres on building platforms that create opportunities, recognise achievement and connect people.",
    "His journey began with The Late Bloomers Network as a platform for skits and entertainment events. With time, he developed a broader vision, transforming the platform into a registered corporate network with interests spanning media, events, talent management, creative services and impact-driven initiatives.",
    "Under his leadership, the network has developed a growing portfolio of awards, recognition programmes, business and leadership gatherings, creative ventures and community initiatives. His work reflects a commitment to celebrating excellence, creating platforms for emerging and established talents, and building meaningful relationships across industries.",
    "Beyond media and events, Andy is committed to initiatives that contribute to community development. Through Bloom Care Foundation, he supports efforts focused on vulnerable children, educational support, mentorship and community outreach.",
    "As CEO and Founder, his vision is to establish The Late Bloomers Network as a respected African network with international reach, capable of developing sustainable projects, building strategic partnerships and creating opportunities across different sectors.",
    "His journey reflects a belief that growth is a continuous process and that a strong vision, consistent effort and the right opportunities can transform an idea into an institution with lasting impact.",
  ],
  quote: "Growth is a continuous process. A strong vision, consistent effort and the right opportunities can transform an idea into an institution with lasting impact.",
  image: "/images/leadership-profile-1.jpeg",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "media-production",
    title: "Media & Digital Content Production",
    description:
      "We collaborate with brands, businesses, institutions, professionals, creatives and event organisers to develop content that communicates their message and showcases their work.",
    features: [
      "Video production and digital programmes",
      "Personality interviews and features",
      "Event photography, videography and media coverage",
      "Corporate and promotional video production",
      "Digital storytelling and editorial content",
      "Social media content creation",
      "Media publicity and coverage partnerships",
    ],
    cta: "Produce Media Content",
    ctaAction: "project",
    image: "/images/media-production.jpg",
  },
  {
    id: "events-awards",
    title: "Events, Awards & Conference Management",
    description:
      "We work with organisations, institutions, brands and individuals seeking to organise professional events or develop structured recognition and engagement platforms.",
    features: [
      "Event concept development and planning",
      "Awards and recognition programme development",
      "Conferences, summits and forums",
      "Corporate galas, launches and networking events",
      "Event coordination and execution",
      "Event publicity and promotional campaigns",
      "Sponsorship planning and coordination",
    ],
    cta: "Plan an Event With Us",
    ctaAction: "event",
    image: "/images/awards-gala.jpg",
  },
  {
    id: "talent-management",
    title: "Talent Management & Development",
    description:
      "We welcome engagement with creatives, media personalities, speakers, entrepreneurs and other professionals seeking to strengthen their presence and access new opportunities.",
    features: [
      "Talent identification and development",
      "Personal branding and professional positioning",
      "Profile development and portfolio support",
      "Connecting talents with relevant opportunities",
      "Media features and publicity coordination",
      "Professional networking and collaboration opportunities",
      "Talent representation and management arrangements",
    ],
    cta: "Work With Our Team",
    ctaAction: "talent",
    image: "/images/talent-management.jpg",
  },
  {
    id: "creative-services",
    title: "Creative Services & Digital Marketing",
    description:
      "Our approach combines creativity, strategic communication and digital platforms to help clients strengthen their brand presence and pursue their marketing objectives.",
    features: [
      "Brand identity and creative design",
      "Digital marketing strategy",
      "Social media management",
      "Social media campaign planning and execution",
      "Promotional graphics and digital advertising materials",
      "Content calendars and campaign development",
      "Business and event publicity",
      "Digital brand positioning and audience engagement",
    ],
    cta: "Discuss Your Project",
    ctaAction: "project",
    image: "/images/creative-services.jpg",
  },
  {
    id: "community-impact",
    title: "Community Impact & Social Initiatives",
    description:
      "We aim to work with individuals, institutions, volunteers, donors and corporate partners to develop initiatives that respond to community needs and contribute to lasting positive change.",
    features: [
      "Community outreach and support initiatives",
      "Educational support for underserved communities",
      "Mentorship and personal development initiatives",
      "Support programmes for vulnerable and street-connected children",
      "School-based projects and community engagement",
      "Volunteer and institutional partnerships",
      "Social-impact campaigns and fundraising collaborations",
    ],
    cta: "Partner With Us for Impact",
    ctaAction: "impact",
    image: "/images/bloom-care.jpg",
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: "elite-achievement",
    title: "Elite Achievement Awards",
    category: "Award",
    description: "Honouring trailblazers and outstanding leaders across multiple industries.",
    focus: "Individual & Corporate Distinction",
    image: "/images/awards-summit/elite-achievement.webp",
    featured: true,
  },
  {
    id: "elite-40",
    title: "Elite 40 Excellence Awards",
    category: "Award",
    description: "Celebrating the top 40 emerging young achievers shaping the continent's future.",
    focus: "Next-Generation Visionaries",
  },
  {
    id: "ghana-business",
    title: "Ghana Business & Innovative Awards",
    category: "Award",
    description: "Spotlighting homegrown enterprise innovation, sustainability, and market leadership.",
    focus: "Enterprise & Economic Growth",
  },
  {
    id: "outstanding-eminence",
    title: "Outstanding Eminence Awards",
    category: "Award",
    description: "Recognising exemplary leadership, civic contributions, and lifetime excellence.",
    focus: "Eminence & Service",
    image: "/images/awards-summit/outstanding-eminence.webp",
    featured: true,
  },
  {
    id: "ghana-ace",
    title: "Ghana Ace Awards",
    category: "Award",
    description: "Premier recognition for stellar performance across creative arts, media, and commerce.",
    focus: "Creative Excellence",
  },
  {
    id: "africa-business",
    title: "Africa Business & Entrepreneurship Awards",
    category: "Award",
    description: "Pan-African platform celebrating transformative entrepreneurship and trade.",
    focus: "Pan-African Impact",
  },
  {
    id: "women-artistry",
    title: "Women Artistry Excellence Awards",
    category: "Award",
    description: "Dedicated to celebrating exceptional female creators, artists, and leaders in culture.",
    focus: "Female Creative Leadership",
  },
  {
    id: "next-gen-summit",
    title: "The Next Gen Summit",
    category: "Summit",
    description: "Empowering youth, student leaders, and young entrepreneurs with skills and mentorship.",
    focus: "Youth Empowerment",
  },
  {
    id: "global-business-summit",
    title: "Global Business and Leadership Summit",
    category: "Summit",
    description: "Connecting global investors, corporate executives, policymakers, and innovators.",
    focus: "International Leadership",
    image: "/images/awards-summit/global-business-summit.webp",
    featured: true,
  },
];

export const BLOOM_CARE_FOUNDATION = {
  name: "BLOOM CARE FOUNDATION",
  tagline: "Seeds of Hope, Acts of Love",
  badge: "Social-Impact Initiative under The Late Bloomers Network",
  about:
    "Bloom Care Foundation is a registered social-impact initiative under The Late Bloomers Network, committed to supporting vulnerable children, underserved schools and communities through charitable outreach, educational support, mentorship and community development initiatives.",
  belief:
    "We believe that every child deserves an opportunity to learn, grow and build a better future. Through practical support, partnerships and acts of compassion, we seek to address community needs and create opportunities for individuals and families to thrive.",
  mission:
    "To support vulnerable children and underserved communities through educational assistance, mentorship, charitable outreach and initiatives that promote wellbeing, opportunity and personal development.",
  vision:
    "To build a society where every child has the opportunity to learn, grow and thrive, and where communities are strengthened through compassion, collective responsibility and meaningful action.",
  coreValues: [
    { title: "Compassion", desc: "Treating every individual with care, dignity and understanding." },
    { title: "Service", desc: "Responding to community needs through practical action." },
    { title: "Integrity", desc: "Upholding honesty, accountability and responsible stewardship." },
    { title: "Inclusiveness", desc: "Supporting people and communities without discrimination." },
    { title: "Empowerment", desc: "Creating opportunities for children and young people to develop their potential." },
    { title: "Collaboration", desc: "Working with donors, volunteers, institutions and partners to achieve shared goals." },
  ],
  focusAreas: [
    {
      id: "vulnerable-children",
      number: 1,
      title: "Support for Vulnerable Children",
      description:
        "We organise charitable initiatives aimed at supporting vulnerable and street-connected children with practical assistance and opportunities for improved wellbeing.",
      image: "/images/bloom-care.jpg",
    },
    {
      id: "educational-support",
      number: 2,
      title: "Educational Support",
      description:
        "We seek to support underserved schools and learners through educational materials, school-based projects and other initiatives that contribute to learning and development.",
      image: "/images/education-support.jpg",
    },
    {
      id: "girls-welfare",
      number: 3,
      title: "Girls’ Welfare and Menstrual Health",
      description:
        "We support initiatives such as sanitary pad donations and menstrual health awareness to help girls manage their menstrual health with dignity and participate confidently in education.",
      image: "/images/girls-welfare.jpg",
    },
    {
      id: "mentorship",
      number: 4,
      title: "Mentorship and Personal Development",
      description:
        "We aim to create opportunities for children and young people to receive guidance, develop confidence and build skills that support their future.",
      image: "/images/talent-management.jpg",
    },
    {
      id: "community-outreach",
      number: 5,
      title: "Community Outreach",
      description:
        "We work to bring people together through charitable activities, donations and community-based projects that respond to identified needs.",
      image: "/images/creative-services.jpg",
    },
  ],
  howToGetInvolved: [
    "Making a donation towards an approved initiative.",
    "Volunteering your time and skills.",
    "Donating educational materials, sanitary pads or other requested supplies.",
    "Partnering with us on community projects.",
    "Supporting our outreach campaigns and fundraising activities.",
  ],
};
