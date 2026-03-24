// Hero Configuration - Edit all text and images here
export const HERO_CONFIG = {
  // Background Images (add/remove/change images here)
  backgroundImages: [
    '/001.png.jpg',
    '/002.jpg', 
    '/003.jpg'
  ],
  
  // Auto-change interval in milliseconds (5000 = 5 seconds)
  slideInterval: 5000,
  
  // Main Hero Text Content
  content: {
    title: "Expert maintenance solutions for solar panels and electrical transmission infrastructure.",
    subtitle1: "Maximize efficiency and ensure reliable power systems.",
    subtitle2: "",
    ctaButtonText: "Enquire Us",
    ctaButtonLink: "https://wa.me/919574164821?text=Hi, I would like to know further more services."
  },
  
  // Statistics Section
  stats: [
    {
      icon: "⚡",
      number: "500+",
      label: "Projects",
      animationType: "rotate" // rotate, scale, bounce, float
    },
    {
      icon: "🌱",
      number: "15+", 
      label: "Years",
      animationType: "scale"
    },
    {
      icon: "🏆",
      number: "100%",
      label: "Quality",
      animationType: "float"
    }
  ],
  
  // Animation Settings
  animations: {
    // Text animation delays (in seconds)
    titleDelay: 0.1,
    subtitle1Delay: 0.2,
    subtitle2Delay: 0.3,
    buttonDelay: 0.4,
    statsDelay: 0.5,
    
    // Animation durations
    textDuration: 0.6,
    buttonHoverDuration: 0.2,
    
    // Background elements
    enableFloatingElements: true,
    floatingElementsCount: 2
  },
  
  // Styling Options
  styling: {
    // Text colors
    titleColor: "white",
    subtitleColor: "white", 
    buttonTextColor: "white",
    statsTextColor: "white",
    
    // Background overlay opacity (0-1)
    backgroundOverlay: 0.4,
    
    // Button styling
    buttonGradient: "linear-gradient(135deg, #4CAF50 0%, #2E7D32 100%)",
    buttonHoverGradient: "linear-gradient(135deg, #66BB6A 0%, #4CAF50 100%)",
    
    // Stats styling
    statsBackground: "rgba(0, 0, 0, 0.2)",
    statsBlur: "10px"
  },
  
  // Responsive Settings
  responsive: {
    mobile: {
      titleFontSize: "2.2rem",
      subtitleFontSize: "1.1rem",
      buttonPadding: "16px 32px",
      statsLayout: "column" // column or row
    },
    tablet: {
      titleFontSize: "2.8rem", 
      subtitleFontSize: "1.3rem",
      buttonPadding: "16px 32px",
      statsLayout: "row"
    },
    desktop: {
      titleFontSize: "4rem",
      subtitleFontSize: "1.6rem", 
      buttonPadding: "18px 36px",
      statsLayout: "row"
    }
  }
};

// Easy editing instructions:
// 1. Change backgroundImages array to use your own images
// 2. Edit content object to change all text
// 3. Modify stats array to change statistics shown
// 4. Adjust animations object to control timing
// 5. Update styling object to change colors and appearance
// 6. Modify responsive settings for different screen sizes