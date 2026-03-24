import React, { useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { WEBSITE_CONFIG } from '../config/websiteConfig';
import '../styles/Blog.css';

const BlogPage = () => {
  const [selectedPost, setSelectedPost] = useState(null);
  const controls = useAnimation();
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate(-1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add scroll to top on component mount
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  React.useEffect(() => {
    // Force animation to start after component mounts
    const timer = setTimeout(() => {
      controls.start('visible');
    }, 100);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          controls.start('visible');
        }
      },
      { threshold: 0.1 } // Reduced threshold for mobile compatibility
    );

    const element = document.getElementById('blog-page');
    if (element) observer.observe(element);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [controls]);



  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 100,
        duration: 0.7
      }
    }
  };

  return (
    <section id="blog-page" className="blog" style={{ paddingTop: '120px', minHeight: '100vh' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <h1 style={{ fontSize: '3rem', color: 'var(--primary-green)', marginBottom: '1rem' }}>
            Our Blog
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '800px', margin: '0 auto' }}>
            Stay updated with the latest insights, trends, and news from our industry experts.
          </p>
        </motion.div>
        
        <motion.div 
          className="blog-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {WEBSITE_CONFIG.blog.map((post, index) => (
            <motion.article 
              key={post.id} 
              className="blog-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedPost(post)}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(76, 175, 80, 0.2)",
                transition: { duration: 0.3 }
              }}
            >
              <div className="blog-image">
                <img 
                  src={post.image} 
                  alt={post.title}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/600x400/4CAF50/ffffff?text=Solar+Panel+Cleaning';
                  }}
                />
              </div>
              <div className="blog-content">
                <h3>{post.title}</h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                <div className="blog-meta">
                  <span className="author">{post.author}</span>
                  <span className="date">{post.date || 'Recent'}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
        
        <div className="back-button-section">
          <button className="back-button-bottom" onClick={handleBackClick}>
            <i className="fas fa-arrow-left"></i>
            Back to Previous Page
          </button>
        </div>
      </div>

      {selectedPost && (
        <motion.div 
          className="modal-overlay" 
          onClick={() => setSelectedPost(null)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div 
            className="blog-modal" 
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
          >
            <button className="close-btn" onClick={() => setSelectedPost(null)}>&times;</button>
            <img 
              src={selectedPost.image} 
              alt={selectedPost.title} 
              className="modal-image"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/800x300/4CAF50/ffffff?text=Solar+Panel+Cleaning';
              }}
            />
            <div className="modal-content">
              <div className="modal-category">{selectedPost.category}</div>
              <h2>{selectedPost.title}</h2>
              <div className="modal-meta">
                <span>{selectedPost.author}</span>
                <span>{selectedPost.date || 'Recent'}</span>
              </div>
              <p className="modal-text">{selectedPost.content}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default BlogPage;