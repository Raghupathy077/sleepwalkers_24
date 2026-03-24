// Website Configuration - Easy to modify images and content
export const WEBSITE_CONFIG = {
  // Company Information
  company: {
    name: "Sleepwalkers",
    tagline: "Professional Solar Panel Cleaning & Transmission Line Services",
    logo: "/images/logo.png", // Replace with your logo
    description: "Leading provider of solar panel cleaning and electrical transmission line maintenance services."
  },

  // Hero Section
  hero: {
    title: "",
    subtitle: "",
    description1: "Expert maintenance solutions for solar panels and electrical transmission infrastructure.",
    description2: "Maximize efficiency and ensure reliable power systems.",
    backgroundImage: "/001.png.jpg",
    ctaText: "Enquire Us",
    alignment: "right" // Options: "left", "center", "right"
  },

  // About Section
  about: {
    title: "About Us",
    description: "For over 15 years, we've been delivering exceptional business solutions that drive growth and innovation across industries. Our commitment to excellence and client success has made us a trusted partner for companies worldwide, helping them achieve their strategic objectives.",
    image: "/image.png",
    stats: [
      { number: "500+", label: "Projects Completed" },
      { number: "10+", label: "Years Experience" }
    ]
  },

  // Services - EDIT THESE TEXTS
  services: [
    {
      title: "Transmission Line Design",
      category: "Design Solutions",
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&h=400&fit=crop",
      description: "Our comprehensive transmission line design services ensure cost-effective and reliable energy delivery networks. We specialize in designing high-voltage transmission systems that meet industry standards while optimizing performance and minimizing environmental impact. Our expert team provides detailed engineering solutions for power transmission infrastructure."
    },
    {
      title: "Tower Design and Foundation",
      category: "Structural Engineering",
      image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&h=400&fit=crop",
      description: "We provide specialized tower design and foundation engineering services for transmission infrastructure. Our accurate and optimized designs ensure maximum structural integrity, longevity, and safety. We consider all environmental factors and loading conditions to deliver robust solutions that withstand extreme weather conditions."
    },
    {
      title: "Renewable Energy Evacuation Solution",
      category: "Grid Integration",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&h=400&fit=crop",
      description: "Our renewable energy evacuation solutions provide complete power evacuation systems from generation points to grid connections. We design optimized transmission networks for solar, wind, and other renewable energy projects, ensuring efficient energy transfer and grid stability while meeting regulatory requirements."
    },
    {
      title: "Metallurgical Support",
      category: "Material Engineering",
      image: "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=600&h=400&fit=crop",
      description: "We offer expert metallurgical consultancy services for aluminum alloy rods, HTLS conductors, and hardware development. Our team provides comprehensive material analysis, testing, and optimization services to enhance performance, durability, and reliability of transmission system components."
    },
    {
      title: "Asset Management",
      category: "Maintenance Services",
      image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&h=400&fit=crop",
      description: "Our comprehensive asset management services provide overall health monitoring of transmission assets. We help predict remaining equipment life, optimize maintenance schedules, and formulate effective maintenance strategies to maximize asset performance while minimizing operational costs and downtime."
    },
    {
      title: "Inspection And Testing",
      category: "Quality Assurance",
      image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&h=400&fit=crop",
      description: "We provide a complete range of inspection and testing services for transmission system components and manufacturers. Our certified team offers third-party inspection, quality assurance testing, and compliance verification to ensure all equipment meets industry standards and safety requirements."
    }
  ],

  // Products/Portfolio - EDIT THESE TEXTS
  products: [
    {
      id: 1,
      title: "Zero Dirt - Indigenous Solar Panel Cleaning Robot",
      icon: "",
      image: "/two.png",
      shortDescription: "Zero Dirt - an indigenously designed robot that perfects your solar panels with zero dirt and zero water, thereby desert friendly.",
      fullDescription: "Our revolutionary 'Zero Dirt' robotic cleaning system is an indigenously designed solution that ensures perfect solar panel cleaning without using any water. This innovative technology is specifically designed for desert environments, providing efficient cleaning while being environmentally sustainable and cost-effective.",
      features: [
        "Zero water consumption",
        "Desert-friendly operation",
        "Indigenous design and manufacturing",
        "Automated cleaning cycles",
        "Environmentally sustainable",
        "Remote monitoring capabilities"
      ],
      price: "Contact for quote"
    },
    {
      id: 2,
      title: "Wet cleaning - Intelligent Solar Panel Cleaning",
      icon: "",
      image: "/three.png",
      shortDescription: "Advanced water-based cleaning technology with intelligent sensors for optimal solar panel maintenance and efficiency.",
      fullDescription: "Our Intelligent Water-Based Solar Cleaning System utilizes precision water jets and smart sensors to provide thorough cleaning while conserving water. The system automatically adjusts cleaning intensity based on panel condition and environmental factors.",
      features: [
        "Smart water management system",
        "Automated dirt detection",
        "Precision cleaning jets",
        "Water recycling capability",
        "Real-time monitoring",
        "Scheduled maintenance alerts"
      ],
      price: "Contact for quote"
    },
    {
      id: 3,
      title: " Zero Dirt Pro , Max , Flex Series",
      icon: "",
      image: "/five.png",
      shortDescription: "Advanced series of robotic solar panel cleaning systems with Pro, Max, and Flex variants for different installation requirements.",
      fullDescription: "Our Zero Dirt Pro, Max, and Flex Series offers versatile robotic cleaning solutions tailored to various solar installation types. Each variant is designed for specific panel configurations and site requirements, providing optimal cleaning performance with zero water consumption.",
      features: [
        "Multiple variant options (Pro/Max/Flex)",
        "Customizable for different installations",
        "Zero water consumption technology",
        "Advanced robotic navigation",
        "Weather-resistant design",
        "Remote monitoring and control"
      ],
      price: "Starting from $150"
    }
  ],

  // Blog Posts
  blog: [
    {
      id: 1,
      title: "Zero Dirt Robot: Revolutionary Waterless Solar Panel Cleaning",
      excerpt: "Discover how our indigenous Zero Dirt robot achieves perfect solar panel cleaning without using any water.",
      content: "The Zero Dirt robot represents a breakthrough in solar panel maintenance technology. This indigenously designed system uses advanced dry cleaning mechanisms to remove dust, dirt, and debris without consuming any water, making it perfect for desert installations and water-scarce regions. The robot's intelligent navigation system ensures complete panel coverage while preventing damage to delicate photovoltaic surfaces.",
      image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&h=400&fit=crop",
      author: "Dr. Rajesh Kumar",
      category: "Innovation",
      date: "March 15, 2024"
    },
    {
      id: 2,
      title: "Wet Cleaning vs Dry Cleaning: Choosing the Right Solar Panel Maintenance",
      excerpt: "Compare intelligent wet cleaning systems with waterless dry cleaning robots for optimal solar panel performance.",
      content: "Solar panel cleaning technology has evolved significantly with two main approaches: intelligent wet cleaning and waterless dry cleaning. Wet cleaning systems use precision water jets with smart sensors to provide thorough cleaning while conserving water through recycling systems. Dry cleaning robots like our Zero Dirt series eliminate water usage entirely, making them ideal for arid regions and large-scale installations.",
      image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&h=400&fit=crop",
      author: "Engineer Priya Sharma",
      category: "Technology",
      date: "March 10, 2024"
    },
    {
      id: 3,
      title: "Zero Dirt Pro, Max & Flex Series: Tailored Solutions for Every Installation",
      excerpt: "Explore our comprehensive range of robotic cleaning systems designed for different solar panel configurations.",
      content: "Our Zero Dirt Pro, Max, and Flex Series offers versatile solutions for diverse solar installations. The Pro series handles residential and small commercial setups with precision cleaning. The Max series is engineered for large-scale utility installations with enhanced coverage and durability. The Flex series provides adaptable cleaning for complex panel arrangements and challenging terrains, all while maintaining zero water consumption.",
      image: "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=600&h=400&fit=crop",
      author: "Technical Team",
      category: "Products",
      date: "March 5, 2024"
    },
    {
      id: 4,
      title: "Maximizing Solar Efficiency: The Impact of Regular Panel Cleaning",
      excerpt: "Learn how consistent cleaning with advanced robotic systems can boost solar panel efficiency by up to 30%.",
      content: "Regular solar panel cleaning is crucial for maintaining optimal energy output. Dust accumulation, bird droppings, and environmental pollutants can reduce efficiency by 15-30%. Our robotic cleaning systems ensure consistent maintenance schedules, preventing efficiency losses and extending panel lifespan. Automated cleaning eliminates human error and provides uniform results across entire installations.",
      image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&h=400&fit=crop",
      author: "Dr. Anita Verma",
      category: "Maintenance",
      date: "February 28, 2024"
    },
    {
      id: 5,
      title: "Desert Solar Installations: Overcoming Sand and Dust Challenges",
      excerpt: "How waterless cleaning technology is revolutionizing solar energy in arid environments and desert regions.",
      content: "Desert regions offer immense potential for solar energy generation due to abundant sunshine, but they also present unique challenges. Sand storms, dust accumulation, and water scarcity make traditional cleaning methods impractical. Our Zero Dirt technology addresses these challenges by providing effective cleaning without water consumption, making desert solar installations more viable and profitable.",
      image: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?w=600&h=400&fit=crop",
      author: "Dr. Ahmed Hassan",
      category: "Environment",
      date: "February 20, 2024"
    },
    {
      id: 6,
      title: "Smart Monitoring: IoT Integration in Solar Panel Cleaning Systems",
      excerpt: "Explore how Internet of Things technology enhances automated solar panel maintenance and performance tracking.",
      content: "Modern solar panel cleaning systems integrate IoT sensors and smart monitoring capabilities to optimize maintenance schedules and track performance metrics. Our intelligent systems monitor dust accumulation levels, weather conditions, and panel efficiency in real-time, automatically triggering cleaning cycles when needed. This data-driven approach maximizes energy output while minimizing maintenance costs.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop",
      author: "Tech Specialist Ravi Patel",
      category: "Smart Technology",
      date: "February 15, 2024"
    }
  ],

  // Clients
  clients: [
    {
      name: "Tesla",
      icon: "fas fa-bolt", // Electric/Energy icon
      website: "https://tesla.com"
    },
    {
      name: "SolarCity",
      icon: "fas fa-sun", // Solar icon
      website: "https://solarcity.com"
    },
    {
      name: "General Electric",
      icon: "fas fa-industry", // Industrial icon
      website: "https://ge.com"
    },
    {
      name: "Siemens",
      icon: "fas fa-cogs", // Engineering icon
      website: "https://siemens.com"
    },
    {
      name: "ABB",
      icon: "fas fa-plug", // Electrical icon
      website: "https://abb.com"
    },
    {
      name: "Schneider Electric",
      icon: "fas fa-lightning-bolt", // Power icon
      website: "https://schneider-electric.com"
    }
  ],

  // Team Members
  team: [
    {
      name: "Mike Johnson",
      position: "Lead Technician",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      bio: "15+ years experience in solar panel maintenance and electrical systems.",
      expertise: ["Solar Panel Cleaning", "System Diagnostics", "Safety Protocols"]
    },
    {
      name: "Sarah Davis",
      position: "Electrical Engineer",
      image: "https://images.unsplash.com/photo-1494790108755-2616c9c0e8e0?w=400&h=400&fit=crop",
      bio: "Certified electrical engineer specializing in transmission line maintenance.",
      expertise: ["Transmission Lines", "Electrical Safety", "System Design"]
    },
    {
      name: "David Chen",
      position: "Solar Specialist",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      bio: "Expert in solar panel installation and performance optimization.",
      expertise: ["Solar Installation", "Performance Analysis", "Maintenance"]
    },
    {
      name: "Lisa Rodriguez",
      position: "Operations Manager",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      bio: "Manages daily operations and ensures quality service delivery.",
      expertise: ["Project Management", "Quality Control", "Customer Service"]
    }
  ]
};

// Easy image replacement function
export const replaceImage = (section, key, newImageUrl) => {
  WEBSITE_CONFIG[section][key] = newImageUrl;
};

// Easy content replacement function
export const replaceContent = (section, key, newContent) => {
  WEBSITE_CONFIG[section][key] = newContent;
};