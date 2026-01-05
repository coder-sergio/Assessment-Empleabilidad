import React from "react";

interface CardProps {
  title: string;
  description?: string;
  imageUrl?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  title,
  description,
  imageUrl,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      style={{
        width: '100%',
        borderRadius: '15px',
        boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
        background: 'white',
        overflow: 'hidden',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease'
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px)';
        e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.2)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.1)';
      }}
    >
      {imageUrl && (
        <div style={{ overflow: 'hidden', height: '220px' }}>
          <img 
            src={imageUrl} 
            alt={title} 
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.3s ease'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          />
        </div>
      )}
      <div style={{ padding: '25px' }}>
        <h3 style={{
          fontSize: '22px',
          fontWeight: '700',
          color: '#1f2937',
          marginBottom: '12px',
          lineHeight: '1.3'
        }}>{title}</h3>
        {description && (
          <p style={{
            fontSize: '15px',
            color: '#6b7280',
            lineHeight: '1.6',
            margin: 0
          }}>{description}</p>
        )}
      </div>
    </div>
  );
};
