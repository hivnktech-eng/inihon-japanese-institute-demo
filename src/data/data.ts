import { InstituteData } from "../types";

export const instituteData: InstituteData = {
  name: "iNihon Japanese Language Institute",
  logo: "/logo.svg",
  description: "Master the Japanese language with expert guidance. iNihon offers comprehensive courses designed to take you from beginner to fluent, focusing on both language proficiency and cultural understanding.",
  mission: "To empower students with the language skills and cultural insights necessary to succeed in Japan and the global Japanese-speaking community.",
  vision: "To be the leading global center for Japanese language education, bridging cultures and creating opportunities for lifelong learning.",
  contact: {
    email: "admissions@inihon.in",
    phone: "+91 79 4000 0000",
    address: "3rd Floor, Silicon Valley, Vastrapur, Ahmedabad, Gujarat 380015, India",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.697921319323!2d72.52220437590824!3d23.0348784158482!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84966601f0a1%3A0x6b2e04e76d915993!2sSilicon%20Valley!5e0!3m2!1sen!2sin!4v1715000000000!5m2!1sen!2sin"
  },
  socialLinks: {
    facebook: "https://facebook.com/inihon.india",
    twitter: "https://twitter.com/inihon_india",
    instagram: "https://instagram.com/inihon_india",
    linkedin: "https://linkedin.com/company/inihon-india",
    youtube: "https://youtube.com/inihon_india"
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Courses", href: "/#courses" },
    { label: "Testimonials", href: "/#testimonials" },
    { label: "Blog", href: "/blog" },
    { label: "Gallery", href: "/#gallery" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/#contact" }
  ],
  stats: [
    { label: "Happy Students", value: "2500", suffix: "+" },
    { label: "Expert Senseis", value: "25", suffix: "+" },
    { label: "Years of Excellence", value: "8", suffix: "+" },
    { label: "JLPT Success Rate", value: "98", suffix: "%" }
  ],
  courses: [
    {
      id: "jlpt-n5",
      title: "Beginner Japanese (N5)",
      level: "Beginner",
      description: "Start your Japanese journey with the basics of Hiragana, Katakana, and essential Kanji.",
      longDescription: "Our N5 course is meticulously designed for absolute beginners. We focus on building a rock-solid foundation in Hiragana and Katakana, followed by the first 100 essential Kanji characters. You will learn basic sentence patterns, daily greetings, and the ability to understand slow, clear Japanese in common life situations. This course is the essential first step for anyone aspiring to work or study in Japan.",
      duration: "3 Months",
      price: "₹14,999",
      features: [
        "Hiragana & Katakana mastery",
        "100+ basic Kanji characters",
        "Everyday greetings & introductions",
        "Basic sentence structure & grammar",
        "Listening practice with native audio",
        "Cultural etiquette workshops",
        "Weekly assessment & feedback",
        "Mock JLPT N5 examination"
      ],
      image: "https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=800&auto=format&fit=crop",
      isPopular: false
    },
    {
      id: "jlpt-n4",
      title: "Elementary Japanese (N4)",
      level: "Elementary",
      description: "Build on your foundation with more complex grammar and expanded vocabulary.",
      longDescription: "The N4 level bridges the gap between basic survival Japanese and practical conversational ability. We dive deeper into verb conjugations, complex particles, and an additional 200 Kanji. By the end of this course, you will be able to read and understand passages on familiar daily topics and follow conversations in daily life if spoken slowly.",
      duration: "4 Months",
      price: "₹18,999",
      features: [
        "300+ total Kanji mastery",
        "Conversational fluency for daily life",
        "Intermediate grammar & conjugations",
        "Reading comprehension of short essays",
        "Listening to daily life conversations",
        "Interactive role-playing sessions",
        "One-on-one speaking practice",
        "Comprehensive N4 mock tests"
      ],
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop",
      isPopular: true
    },
    {
      id: "jlpt-n3",
      title: "Intermediate Japanese (N3)",
      level: "Intermediate",
      description: "Bridge the gap to advanced Japanese with deep dives into nuances and natural speech.",
      longDescription: "N3 is where you start understanding 'real' Japanese used in newspapers and news broadcasts. This course focuses on natural expressions, nuanced grammar, and an extensive vocabulary. You will learn to summarize information, express opinions clearly, and understand slightly more complex social situations. This is a critical milestone for employment in Japanese companies.",
      duration: "5 Months",
      price: "₹24,999",
      features: [
        "600+ Kanji & advanced vocabulary",
        "Natural conversational expressions",
        "Newspaper & article reading",
        "Understanding abstract topics",
        "Listening to natural-speed speech",
        "Debate & presentation practice",
        "Business culture introduction",
        "Intensive N3 exam preparation"
      ],
      image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=800&auto=format&fit=crop",
      isPopular: false
    },
    {
      id: "jlpt-n2",
      title: "Upper-Intermediate (N2)",
      level: "Advanced",
      description: "Achieve business-level proficiency and handle complex topics with ease.",
      longDescription: "Our N2 course is designed for those aiming for professional career paths in Japan. It covers the grammar and vocabulary necessary for complex business environments and academic study. You will master over 1,000 Kanji and gain the ability to understand varied topics in depth, including reports, commentaries, and critiques. This certification is highly valued by employers worldwide.",
      duration: "6 Months",
      price: "₹29,999",
      features: [
        "1000+ Kanji mastery",
        "Business Japanese & Keigo",
        "Advanced composition & writing",
        "Academic & technical reading",
        "Professional listening skills",
        "Cultural nuances in business",
        "Interview techniques & prep",
        "Rigorous N2 mock examinations"
      ],
      image: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?q=80&w=800&auto=format&fit=crop",
      isPopular: false
    },
    {
      id: "business-japanese",
      title: "Business Japanese Master",
      level: "Professional",
      description: "Specialized course for professionals looking to work in Japanese companies.",
      longDescription: "Success in a Japanese workplace requires more than just language; it requires cultural intelligence. This course focuses on Keigo (honorifics), business etiquette, email protocol, and professional communication styles. Ideal for expatriates, business travelers, and those seeking to join multi-national corporations with Japanese ties.",
      duration: "3 Months",
      price: "₹19,999",
      features: [
        "Mastering Keigo (Honorifics)",
        "Business etiquette & manners",
        "Professional email writing",
        "Japanese resume (Rirekisho) prep",
        "Meeting & negotiation skills",
        "Cross-cultural communication",
        "Presentation in Japanese",
        "Real-world business case studies"
      ],
      image: "https://images.unsplash.com/photo-1557425955-df376b5903c8?q=80&w=800&auto=format&fit=crop",
      isPopular: false
    },
    {
      id: "conversation-focus",
      title: "Conversational Fluency",
      level: "All Levels",
      description: "Focus purely on speaking and listening to gain confidence in real-life situations.",
      longDescription: "Break the barrier of hesitation and start speaking with confidence. This immersive course prioritizes verbal communication over written exams. Guided by native instructors, you will practice real-life scenarios, learn modern slang and idioms, and improve your pronunciation and natural rhythm. Perfect for travelers or those who want to connect deeply with Japanese friends.",
      duration: "2 Months",
      price: "₹12,999",
      features: [
        "100% Native instructor sessions",
        "Real-life role-playing scenarios",
        "Modern slang & everyday idioms",
        "Pronunciation & pitch correction",
        "Listening to various dialects",
        "Confidence building exercises",
        "Small group interactive talks",
        "Practical travel Japanese"
      ],
      image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=800&auto=format&fit=crop",
      isPopular: false
    }
  ],
  testimonials: [
    {
      id: "t1",
      name: "Alex Johnson",
      role: "Software Engineer at Rakuten",
      content: "iNihon transformed my career. I went from zero to N2 in just 18 months. The teachers are incredibly supportive!",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?u=alex"
    },
    {
      id: "t2",
      name: "Sneha Patel",
      role: "IT Consultant",
      content: "The best place in Ahmedabad to learn Japanese. The cultural immersion activities make learning so much fun.",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?u=sneha"
    },
    {
      id: "t3",
      name: "Marco Rossi",
      role: "Digital Nomad",
      content: "I took the online courses while traveling. The platform is seamless and the live sessions feel like being in a real classroom.",
      rating: 4,
      avatar: "https://i.pravatar.cc/150?u=marco"
    },
    {
      id: "t4",
      name: "Yuki Tanaka",
      role: "Expat",
      content: "Professional atmosphere and excellent curriculum. Their business course helped me land my dream job at a top Japanese firm.",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?u=yuki"
    },
    {
      id: "t5",
      name: "Rajesh Kumar",
      role: "Student",
      content: "iNihon's N3 course gave me the confidence to interact with my Japanese colleagues more naturally. Highly recommended!",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?u=rajesh"
    },
    {
      id: "t6",
      name: "Emily Davis",
      role: "Artist",
      content: "I love the creative approach to teaching Kanji. It's much easier to remember through stories and visual aids.",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?u=emily"
    },
    {
      id: "t7",
      name: "Liam O'Connor",
      role: "Chef",
      content: "Great flexibility for my busy schedule. The teachers really care about your individual progress.",
      rating: 4,
      avatar: "https://i.pravatar.cc/150?u=liam"
    },
    {
      id: "t8",
      name: "Sophia Martinez",
      role: "Marketing Specialist",
      content: "The small class sizes mean you get plenty of speaking practice. Highly recommended for serious learners.",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?u=sophia"
    },
    {
      id: "t9",
      name: "Noah Kim",
      role: "Game Developer",
      content: "The specific vocabulary lists for the tech industry were exactly what I needed. Professional and efficient.",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?u=noah"
    },
    {
      id: "t10",
      name: "Olivia Brown",
      role: "University Student",
      content: "Passed N5 on my first try! The mock exams were a lifesaver and reflected the actual test perfectly.",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?u=olivia"
    }
  ],
  team: [
    {
      id: "tm1",
      name: "Akiko Sato",
      role: "Head Sensei",
      bio: "With over 20 years of experience, Akiko-sensei specializes in JLPT N1 preparation.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
      socials: { twitter: "#", linkedin: "#" }
    },
    {
      id: "tm2",
      name: "Kenji Nakamura",
      role: "Business Japanese Expert",
      bio: "Kenji spent 15 years in corporate management before transitioning to education.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop",
      socials: { linkedin: "#", instagram: "#" }
    },
    {
      id: "tm3",
      name: "Yumi Ishikawa",
      role: "Conversation Lead",
      bio: "Yumi-sensei's energetic teaching style makes every conversation class a joy.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop",
      socials: { twitter: "#", instagram: "#" }
    },
    {
      id: "tm4",
      name: "Hiroshi Tanaka",
      role: "Grammar Specialist",
      bio: "Hiroshi has a PhD in Japanese Linguistics and loves breaking down complex structures.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
      socials: { linkedin: "#" }
    },
    {
      id: "tm5",
      name: "Minami Watanabe",
      role: "Culture & Activities Coordinator",
      bio: "Minami organizes our tea ceremonies and calligraphy workshops.",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop",
      socials: { instagram: "#" }
    },
    {
      id: "tm6",
      name: "Takashi Suzuki",
      role: "Online Learning Director",
      bio: "Takashi ensures our digital platform remains cutting-edge and accessible.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
      socials: { twitter: "#", linkedin: "#" }
    }
  ],
  faqs: [
    {
      id: "faq1",
      question: "What is the JLPT?",
      answer: "The Japanese Language Proficiency Test (JLPT) is a standardized criterion-referenced test to evaluate and certify Japanese language proficiency for non-native speakers."
    },
    {
      id: "faq2",
      question: "Do you offer online classes?",
      answer: "Yes, we offer both live online classes and hybrid models to suit your schedule and location."
    },
    {
      id: "faq3",
      question: "How long does it take to become fluent?",
      answer: "Fluency depends on your dedication and starting point. Generally, reaching N2 level takes 1.5 to 2 years of consistent study."
    },
    {
      id: "faq4",
      question: "Are your teachers native speakers?",
      answer: "All our core instructors are native Japanese speakers with professional teaching certifications."
    },
    {
      id: "faq5",
      question: "Can I get a student visa through iNihon?",
      answer: "We provide assistance with student visa applications for students enrolled in our long-term intensive programs."
    },
    {
      id: "faq6",
      question: "What materials do you use?",
      answer: "We use a mix of standard textbooks like Minna no Nihongo and our own proprietary materials designed for modern learners."
    },
    {
      id: "faq7",
      question: "Do you have trial classes?",
      answer: "Yes, we offer a free 30-minute trial session for all prospective students to assess their level and meet our teachers."
    },
    {
      id: "faq8",
      question: "Is there an age limit for students?",
      answer: "We welcome students of all ages, from high school students to retirees. Learning Japanese has no age limit!"
    }
  ],
  blogPosts: Array.from({ length: 20 }).map((_, i) => ({
    id: `blog-${i + 1}`,
    title: `Mastering Japanese: Part ${i + 1} - ${["Kanji Tips", "Travel Guide", "Grammar Hacks", "Cultural Nuances"][i % 4]}`,
    excerpt: `Discover the best ways to improve your Japanese skills with our latest guide on ${["effective memorization", "navigating Ahmedabad", "understanding particles", "etiquette"][i % 4]}.`,
    content: `<p>Learning Japanese is a journey that requires patience and the right strategy. In this article, we delve deep into the intricacies of ${["Kanji", "cultural immersion", "advanced grammar", "daily conversation"][i % 4]}.</p><p>Many students struggle with ${["the sheer number of characters", "listening speed", "keigo usage", "reading comprehension"][i % 4]}, but with the right approach, it becomes much easier.</p><p>Stay tuned for more tips and tricks from iNihon Senseis!</p>`,
    date: `2026-05-${(i % 28) + 1}`,
    author: ["Akiko Sato", "Kenji Nakamura", "Yumi Ishikawa"][i % 3],
    category: ["Education", "Travel", "Culture", "Business"][i % 4],
    image: `https://images.unsplash.com/photo-${[
      "1493976040374-85c8e12f0c0e",
      "1528164344705-47542687000d",
      "1542051841857-5f90071e7989",
      "1526481280693-3bfa7568e0f3"
    ][i % 4]}?q=80&w=800&auto=format&fit=crop`,
    tags: ["Learning", "India", "Tips"]
  })),
  gallery: [
    { id: "g1", title: "Calligraphy Workshop", image: "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?q=80&w=800&auto=format&fit=crop", category: "Events" },
    { id: "g2", title: "Tea Ceremony", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop", category: "Culture" },
    { id: "g3", title: "Graduation 2025", image: "https://plus.unsplash.com/premium_photo-1663047243353-06634789808d?q=80&w=800&auto=format&fit=crop", category: "School" },
    { id: "g4", title: "Study Group", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop", category: "Students" },
    { id: "g5", title: "Cultural Field Trip", image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop", category: "Travel" },
    { id: "g6", title: "Language Exchange", image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop", category: "Events" }
  ],
  reviews: [
    { id: "r1", user: "Taro Yamada", rating: 5, comment: "Excellent curriculum and teachers!", date: "2026-04-15" },
    { id: "r2", user: "John Doe", rating: 4, comment: "Very helpful for my job hunting in Japan.", date: "2026-04-10" },
    { id: "r3", user: "Hanako Sato", rating: 5, comment: "I love the community events here.", date: "2026-03-25" }
  ],
  process: [
    { id: 1, title: "Choose Your Course", description: "Select the program that best fits your goals and current level." },
    { id: 2, title: "Free Assessment", description: "Take a placement test and have a chat with one of our teachers." },
    { id: 3, title: "Enroll & Pay", description: "Complete the registration and secure your spot in the upcoming term." },
    { id: 4, title: "Start Learning", description: "Join your first class and begin your exciting Japanese journey!" }
  ],
  footerLinks: {
    quickLinks: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/#about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/#contact" }
    ],
    courses: [
      { label: "Beginner N5", href: "/#courses" },
      { label: "Intermediate N3", href: "/#courses" },
      { label: "Business Japanese", href: "/#courses" },
      { label: "Conversation", href: "/#courses" }
    ],
    support: [
      { label: "FAQ", href: "/#faq" },
      { label: "Visa Assistance", href: "/visa" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" }
    ]
  },
  ctaContent: {
    title: "Ready to Start Your Japanese Adventure?",
    description: "Join thousands of successful students and master Japanese with iNihon. Enroll today and get 10% off your first course!",
    buttonText: "Get Started Now"
  }
};
