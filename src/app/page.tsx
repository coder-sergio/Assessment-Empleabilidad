'use client';

import { useEffect, useState } from 'react';
import { getCharacters } from '@/services/api';
import { Card } from './components/Card';
import { Character, ApiError } from '@/types';

export default function Home() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getCharacters();
        setCharacters(data);
      } catch (err) {
        if (err instanceof ApiError) {
          setError(err.message);
        } else if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Error desconocido al cargar personajes');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: '#f3f4f6'
      }}>
        <div style={{
          textAlign: 'center',
          background: 'white',
          padding: '50px 60px',
          borderRadius: '20px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
        }}>
          <div style={{
            border: '5px solid #e5e7eb',
            borderTop: '5px solid #667eea',
            borderRadius: '50%',
            width: '70px',
            height: '70px',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 25px'
          }}></div>
          <p style={{ fontSize: '20px', color: '#374151', fontWeight: '600' }}>Cargando personajes...</p>
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: '#f3f4f6'
      }}>
        <div style={{
          textAlign: 'center',
          padding: '50px',
          background: 'white',
          borderRadius: '20px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
          maxWidth: '550px'
        }}>
          <div style={{
            fontSize: '64px',
            marginBottom: '20px'
          }}>⚠️</div>
          <p style={{ fontSize: '28px', fontWeight: '700', color: '#dc2626', marginBottom: '15px' }}>
            Error
          </p>
          <p style={{ fontSize: '16px', color: '#6b7280', lineHeight: '1.6' }}>{error}</p>
        </div>
      </div>
    );
  }

  if (characters.length === 0) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: '#f3f4f6'
      }}>
        <div style={{
          background: 'white',
          padding: '50px',
          borderRadius: '20px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
        }}>
          <p style={{ fontSize: '20px', color: '#6b7280', fontWeight: '500' }}>No hay personajes disponibles</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      padding: '50px 20px',
      background: 'linear-gradient(to bottom, #f3f4f6 0%, #e5e7eb 100%)',
      minHeight: '100vh'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '60px'
        }}>
          <h1 style={{
            fontSize: '52px',
            fontWeight: '900',
            marginBottom: '15px',
            color: '#1f2937',
            letterSpacing: '-1px'
          }}>
            Personajes de Rick and Morty
          </h1>
          <p style={{
            fontSize: '18px',
            color: '#6b7280',
            fontWeight: '500'
          }}>
            Explora todos los personajes de la serie
          </p>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '35px'
        }}>
          {characters.map((character) => (
            <Card
              key={character.id}
              title={character.name}
              description={`${character.species} - ${character.status}`}
              imageUrl={character.image}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
