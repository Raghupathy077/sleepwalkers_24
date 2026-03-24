import React, { useState, useEffect } from 'react';
import '../styles/Testimonials.css';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'John Smith',
      role: 'CEO, Solar Energy Corp',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      review: 'Exceptional service! Their Zero Dirt robot technology has revolutionized our solar panel maintenance. Highly recommended for any solar installation.'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      role: 'Operations Manager, Green Power Ltd',
      photo: 'https://images.unsplash.com/photo-1494790108755-2616c9c0e8e0?w=100&h=100&fit=crop&crop=face',
      review: 'Professional team with cutting-edge technology. The water-free cleaning system is perfect for our desert installations. Outstanding results every time.'
    },
    {
      id: 3,
      name: 'Michael Chen',
      role: 'Technical Director, EcoSolutions',
      photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      review: 'Reliable and efficient service. Their indigenous robot design shows real innovation in the renewable energy sector. Great partnership experience.'
    },
    {
      id: 4,
      name: 'Lisa Rodriguez',
      role: 'Project Manager, SunTech Industries',
      photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      review: 'The transmission line maintenance service is top-notch. Quick response times and thorough inspections. They truly understand our business needs.'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="testimonials">
      <div className="container">
        <h2>Testimonials</h2>
        <p className="subtitle">Testimonials</p>
        <div className="testimonials-carousel">
          <div 
            className="testimonials-track"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-content">
                  <p>"{testimonial.review}"</p>
                  <div className="testimonial-author">
                    <img src={testimonial.photo} alt={testimonial.name} />
                    <div className="author-info">
                      <h4>{testimonial.name}</h4>
                      <span>{testimonial.role}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="testimonial-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;