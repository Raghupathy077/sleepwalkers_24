import React from 'react';

const GoogleMap = ({ location, coordinates, zoom = 11 }) => {
  // Create Google Maps embed URL with coordinates
  const mapSrc = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d${coordinates.lng}!3d${coordinates.lat}!2m3!1f0!2f0!3f0!3f0!3m2!1i1024!2i768!4f${zoom}!3m3!1m2!1s0x0%3A0x0!2z${encodeURIComponent(location)}!5e0!3m2!1sen!2sin!4v1234567890`;
  
  return (
    <div className="google-map-container">
      <iframe
        src={mapSrc}
        width="100%"
        height="300"
        style={{ border: 0, borderRadius: '8px' }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={`Map of ${location}`}
      ></iframe>
    </div>
  );
};

export default GoogleMap;