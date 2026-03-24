// Location Configuration - Edit this file to modify locations and projects
export const LOCATION_CONFIG = {
  chennai: {
    name: 'Chennai',
    coordinates: { lat: 13.0827, lng: 80.2707 },
    mapZoom: 11,
    projects: [
      {
        title: 'Tamil Nadu Grid Modernization',
        status: 'Completed',
        description: 'Comprehensive transmission line upgrade project covering 500kV network optimization across Chennai metropolitan area.',
        details: [
          { icon: 'fas fa-calendar', text: 'Duration: 18 months' },
          { icon: 'fas fa-bolt', text: 'Capacity: 500kV' }
        ]
      },
      {
        title: 'Solar Integration Project',
        status: 'In Progress',
        description: 'Large-scale solar farm integration with existing grid infrastructure, including SCADA system implementation.',
        details: [
          { icon: 'fas fa-calendar', text: 'Duration: 24 months' },
          { icon: 'fas fa-solar-panel', text: 'Capacity: 200MW' }
        ]
      }
    ]
  },
  kolkata: {
    name: 'Kolkata',
    coordinates: { lat: 22.5726, lng: 88.3639 },
    mapZoom: 11,
    projects: [
      {
        title: 'Eastern Grid Expansion',
        status: 'Planning',
        description: 'Strategic expansion of transmission infrastructure to support industrial growth in West Bengal region.',
        details: [
          { icon: 'fas fa-calendar', text: 'Duration: 30 months' },
          { icon: 'fas fa-bolt', text: 'Capacity: 400kV' }
        ]
      },
      {
        title: 'Port Connectivity Enhancement',
        status: 'Completed',
        description: 'Specialized transmission solutions for port electrification and industrial zone power supply optimization.',
        details: [
          { icon: 'fas fa-calendar', text: 'Duration: 12 months' },
          { icon: 'fas fa-ship', text: 'Coverage: 3 Ports' }
        ]
      }
    ]
  },
  mumbai: {
    name: 'Mumbai',
    coordinates: { lat: 19.0760, lng: 72.8777 },
    mapZoom: 11,
    projects: [
      {
        title: 'Metropolitan Grid Reinforcement',
        status: 'In Progress',
        description: 'Critical infrastructure upgrade for Mumbai\'s power distribution network with smart grid integration.',
        details: [
          { icon: 'fas fa-calendar', text: 'Duration: 36 months' },
          { icon: 'fas fa-bolt', text: 'Capacity: 765kV' }
        ]
      },
      {
        title: 'Industrial Corridor Development',
        status: 'Completed',
        description: 'Comprehensive power infrastructure development for Maharashtra\'s industrial corridor expansion.',
        details: [
          { icon: 'fas fa-calendar', text: 'Duration: 20 months' },
          { icon: 'fas fa-industry', text: 'Coverage: 50km' }
        ]
      }
    ]
  },
  delhi: {
    name: 'Delhi',
    coordinates: { lat: 28.7041, lng: 77.1025 },
    mapZoom: 11,
    projects: [
      {
        title: 'National Capital Region Upgrade',
        status: 'In Progress',
        description: 'Strategic transmission network enhancement for Delhi NCR with focus on renewable energy integration.',
        details: [
          { icon: 'fas fa-calendar', text: 'Duration: 28 months' },
          { icon: 'fas fa-bolt', text: 'Capacity: 400kV' }
        ]
      },
      {
        title: 'Smart Grid Implementation',
        status: 'Planning',
        description: 'Advanced smart grid deployment across Delhi with real-time monitoring and automated control systems.',
        details: [
          { icon: 'fas fa-calendar', text: 'Duration: 42 months' },
          { icon: 'fas fa-microchip', text: 'Technology: IoT/AI' }
        ]
      }
    ]
  }
};

// Google Maps Configuration
export const MAPS_CONFIG = {
  apiKey: 'YOUR_GOOGLE_MAPS_API_KEY', // Replace with your actual API key
  defaultCenter: { lat: 20.5937, lng: 78.9629 }, // Center of India
  defaultZoom: 5,
  mapStyles: [
    {
      featureType: 'all',
      elementType: 'geometry.fill',
      stylers: [{ weight: '2.00' }]
    },
    {
      featureType: 'all',
      elementType: 'geometry.stroke',
      stylers: [{ color: '#9c9c9c' }]
    },
    {
      featureType: 'all',
      elementType: 'labels.text',
      stylers: [{ visibility: 'on' }]
    }
  ]
};