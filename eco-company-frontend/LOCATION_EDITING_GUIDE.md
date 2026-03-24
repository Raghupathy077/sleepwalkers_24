# Location Configuration Guide

## How to Edit Locations and Projects

### 1. Location Configuration File
Edit `src/config/locationConfig.js` to modify locations, projects, and map settings.

### 2. Adding New Locations
```javascript
// Add new location to LOCATION_CONFIG
newCity: {
  name: 'New City Name',
  coordinates: { lat: LATITUDE, lng: LONGITUDE },
  mapZoom: 11, // Adjust zoom level (1-20)
  projects: [
    {
      title: 'Project Title',
      status: 'Completed|In Progress|Planning',
      description: 'Project description...',
      details: [
        { icon: 'fas fa-calendar', text: 'Duration: X months' },
        { icon: 'fas fa-bolt', text: 'Capacity: XkV' }
      ]
    }
  ]
}
```

### 3. Google Maps Setup

#### Option 1: Using Google Maps Embed API (Current Implementation)
1. Get a Google Maps API key from [Google Cloud Console](https://console.cloud.google.com/)
2. Enable "Maps Embed API"
3. Add your API key to environment variables:
   - Create `.env` file in project root
   - Add: `REACT_APP_GOOGLE_MAPS_API_KEY=your_api_key_here`

#### Option 2: Alternative - No API Key Required
The current implementation will work without an API key but may have limitations.

### 4. Project Status Styling
The CSS automatically styles project status badges:
- **Completed**: Green background
- **In Progress**: Orange background  
- **Planning**: Blue background

### 5. Available Icons
Use FontAwesome icons in project details:
- `fas fa-calendar` - Duration
- `fas fa-bolt` - Electrical capacity
- `fas fa-solar-panel` - Solar projects
- `fas fa-industry` - Industrial projects
- `fas fa-ship` - Port projects
- `fas fa-microchip` - Technology projects

### 6. Coordinates Reference
Find coordinates for new cities:
- Use [LatLong.net](https://www.latlong.net/)
- Or Google Maps (right-click → "What's here?")

### 7. File Structure
```
src/
├── config/
│   └── locationConfig.js     # Edit this file for locations/projects
├── components/
│   ├── GoogleMap.jsx         # Map component (don't edit)
│   └── ProjectManagementServices.jsx
└── styles/
    └── RenewablePages.css    # Styling (add custom styles here)
```

### 8. Example: Adding Bangalore
```javascript
bangalore: {
  name: 'Bangalore',
  coordinates: { lat: 12.9716, lng: 77.5946 },
  mapZoom: 11,
  projects: [
    {
      title: 'Tech Park Grid Integration',
      status: 'In Progress',
      description: 'Smart grid solutions for IT corridor power management.',
      details: [
        { icon: 'fas fa-calendar', text: 'Duration: 15 months' },
        { icon: 'fas fa-microchip', text: 'Technology: Smart Grid' }
      ]
    }
  ]
}
```

The component will automatically generate tabs and content for all locations in the configuration file.