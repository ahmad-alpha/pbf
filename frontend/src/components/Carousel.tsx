"use client";

import React, { useEffect, useState } from "react";

export default function Carousel() {
  const [images, setImages] = useState<string[]>([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("pbf_carousel_images");
      if (raw) {
        setImages(JSON.parse(raw));
        return;
      }
    } catch {}
    // fallback defaults
    setImages([
      "https://via.placeholder.com/1200x500?text=PBF+Championship+2025",
      "https://via.placeholder.com/1200x500?text=National+Tournament",
      "https://via.placeholder.com/1200x500?text=Elite+Players+Showcase",
    ]);
  }, []);

  useEffect(() => {
    if (!images || images.length <= 1) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % images.length), 4000);
    return () => clearInterval(t);
  }, [images]);

  if (!images || images.length === 0) return null;

  return (
    <section style={{ 
      marginBottom: '3rem',
      padding: '0 1rem'
    }}>
      <div style={{ 
        maxWidth: '1280px', 
        margin: '0 auto', 
        position: 'relative',
        borderRadius: '1.5rem',
        overflow: 'hidden',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      }}>
        <div style={{ 
          width: "100%", 
          height: '500px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
            transform: `translateX(-${index * 100}%)`,
          }}>
            {images.map((img, i) => (
              <div key={i} style={{
                minWidth: '100%',
                height: '100%',
                position: 'relative',
              }}>
                <img 
                  src={img} 
                  alt={`slide-${i}`} 
                  style={{ 
                    width: "100%", 
                    height: "100%", 
                    objectFit: "cover",
                  }} 
                />
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.3) 100%)',
                }} />
              </div>
            ))}
          </div>
        </div>
        
        {/* Navigation Dots */}
        <div style={{ 
          position: "absolute", 
          bottom: '1.5rem', 
          left: '50%',
          transform: 'translateX(-50%)',
          display: "flex", 
          gap: '0.75rem',
          zIndex: 10
        }}>
          {images.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setIndex(i)} 
              style={{ 
                width: i === index ? '32px' : '10px',
                height: '10px', 
                borderRadius: '999px', 
                border: "none", 
                background: i === index ? "#fff" : "rgba(255,255,255,0.5)", 
                cursor: "pointer",
                transition: 'all 0.3s ease',
                boxShadow: i === index ? '0 2px 8px rgba(0,0,0,0.2)' : 'none',
              }} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
