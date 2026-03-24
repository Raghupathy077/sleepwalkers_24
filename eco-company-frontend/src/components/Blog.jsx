import React, { useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { WEBSITE_CONFIG } from '../config/websiteConfig';
import '../styles/Blog.css';

const Blog = () => {
  const [selectedPost, setSelectedPost] = useState(null);
  const controls = useAnimation();
  const navigate = useNavigate();

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          controls.start('visible');
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('blog');
    if (element) observer.observe(element);

    return () => observer.disconnect();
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
    <section id="blog" className="blog">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            animate={controls}
            variants={{
              hidden: { opacity: 0, y: -30 },
              visible: { opacity: 1, y: 0 }
            }}
            style={{ color: 'var(--primary-green)' }}
          >
            Latest Blog Posts
          </motion.h2>
          <motion.div 
            className="blog-grid"
            variants={containerVariants}
            initial="hidden"
            animate={controls}
          >
            {WEBSITE_CONFIG.blog.length === 0 ? (
              <div className="empty-blog">
                <p>No blog posts available yet. Check back soon!</p>
              </div>
            ) : (
              WEBSITE_CONFIG.blog.slice(0, 3).map((post, index) => (
                <motion.article 
                  key={post.id} 
                  className="blog-card"
                  variants={cardVariants}
                  onClick={() => setSelectedPost(post)}
                  whileHover={{ 
                    y: -10,
                    scale: 1.02,
                    boxShadow: "0 20px 40px rgba(33, 150, 243, 0.2)",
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
                      <span className="date">{post.date}</span>
                    </div>
                  </div>
                </motion.article>
              ))
            )}
          </motion.div>
          
          <motion.div 
            className="view-all-blogs"
            initial={{ opacity: 0, y: 30 }}
            animate={controls}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 }
            }}
            style={{ textAlign: 'center', marginTop: '3rem' }}
          >
            <motion.button 
              className="cta-button-green"
              onClick={() => navigate('/blog')}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 25px rgba(76, 175, 80, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              View All Blogs
            </motion.button>
          </motion.div>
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
                  <span>{selectedPost.date}</span>
                </div>
                <p className="modal-text">{selectedPost.content}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </section>
    );
};

export default Blog;