'use client';

import { useEffect, useMemo, useState } from 'react';
import { Character, CharacterStats, ApiError } from '@/types';
import { getCharacters, calculateCharacterStats } from '@/services/api';

export default function DashboardPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [filteredCharacters, setFilteredCharacters] = useState<Character[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<CharacterStats>({
    total: 0,
    alive: 0,
    dead: 0,
    unknown: 0,
  });

  useEffect(() => {
    fetchCharacters();
  }, []);

  const fetchCharacters = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getCharacters();
      setCharacters(data);
      setFilteredCharacters(data);
      setStats(calculateCharacterStats(data));
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Error inesperado al cargar los personajes');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let temp = [...characters];

    if (search.trim()) {
      temp = temp.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      temp = temp.filter((c) => c.status === statusFilter);
    }

    setFilteredCharacters(temp);
  }, [search, statusFilter, characters]);

  const totalCharacters = useMemo(() => {
    return filteredCharacters.length;
  }, [filteredCharacters]);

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
          padding: '40px',
          borderRadius: '15px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            border: '4px solid #667eea',
            borderTop: '4px solid transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }}></div>
          <p style={{ fontSize: '18px', color: '#333', fontWeight: '500' }}>Cargando personajes...</p>
        </div>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); }}`}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#f3f4f6'
      }}>
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: '15px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
          maxWidth: '500px',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '48px',
            marginBottom: '20px'
          }}>⚠️</div>
          <h2 style={{ color: '#e53e3e', marginBottom: '15px' }}>Error</h2>
          <p style={{ color: '#666', marginBottom: '25px' }}>{error}</p>
          <button
            onClick={fetchCharacters}
            style={{
              padding: '12px 30px',
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'transform 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f3f4f6',
      padding: '30px 20px'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <h1 style={{
          color: '#1f2937',
          fontSize: '42px',
          fontWeight: '800',
          marginBottom: '40px',
          textAlign: 'center'
        }}>Dashboard de Personajes</h1>

      {/* Estadísticas */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '25px',
        marginBottom: '40px'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          padding: '30px',
          borderRadius: '15px',
          textAlign: 'center',
          boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
          transition: 'transform 0.3s, box-shadow 0.3s'
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = 'translateY(-5px)';
          e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.25)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
        }}>
          <h3 style={{ color: 'white', fontSize: '16px', fontWeight: '500', marginBottom: '10px' }}>Total</h3>
          <p style={{ fontSize: '36px', fontWeight: 'bold', color: 'white', margin: 0 }}>{stats.total}</p>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
          padding: '30px',
          borderRadius: '15px',
          textAlign: 'center',
          boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
          transition: 'transform 0.3s, box-shadow 0.3s'
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = 'translateY(-5px)';
          e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.25)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
        }}>
          <h3 style={{ color: 'white', fontSize: '16px', fontWeight: '500', marginBottom: '10px' }}>Vivos</h3>
          <p style={{ fontSize: '36px', fontWeight: 'bold', color: 'white', margin: 0 }}>{stats.alive}</p>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
          padding: '30px',
          borderRadius: '15px',
          textAlign: 'center',
          boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
          transition: 'transform 0.3s, box-shadow 0.3s'
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = 'translateY(-5px)';
          e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.25)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
        }}>
          <h3 style={{ color: 'white', fontSize: '16px', fontWeight: '500', marginBottom: '10px' }}>Muertos</h3>
          <p style={{ fontSize: '36px', fontWeight: 'bold', color: 'white', margin: 0 }}>{stats.dead}</p>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
          padding: '30px',
          borderRadius: '15px',
          textAlign: 'center',
          boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
          transition: 'transform 0.3s, box-shadow 0.3s'
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = 'translateY(-5px)';
          e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.25)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
        }}>
          <h3 style={{ color: 'white', fontSize: '16px', fontWeight: '500', marginBottom: '10px' }}>Desconocido</h3>
          <p style={{ fontSize: '36px', fontWeight: 'bold', color: 'white', margin: 0 }}>{stats.unknown}</p>
        </div>
      </div>

      {/* Filtros */}
      <div style={{
        padding: '30px',
        background: 'white',
        marginBottom: '30px',
        borderRadius: '15px',
        boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
      }}>
        <h2 style={{
          color: '#333',
          fontSize: '24px',
          fontWeight: '700',
          marginBottom: '25px'
        }}>Filtros de búsqueda</h2>
        <div style={{
          display: 'flex',
          gap: '30px',
          flexWrap: 'wrap'
        }}>
          <div style={{ flex: '1 1 280px' }}>
            <label htmlFor="search" style={{
              display: 'block',
              marginBottom: '12px',
              color: '#555',
              fontWeight: '600',
              fontSize: '14px'
            }}>Buscar personaje:</label>
            <input
              id="search"
              type="text"
              placeholder="Ingresa el nombre del personaje..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: '100%',
                padding: '14px 16px',
                border: '2px solid #e5e7eb',
                borderRadius: '10px',
                fontSize: '15px',
                transition: 'border-color 0.3s',
                outline: 'none',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = '#667eea'}
              onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
            />
          </div>
          <div style={{ flex: '1 1 280px' }}>
            <label htmlFor="status" style={{
              display: 'block',
              marginBottom: '12px',
              color: '#555',
              fontWeight: '600',
              fontSize: '14px'
            }}>Filtrar por estado:</label>
            <select
              id="status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{
                width: '100%',
                padding: '14px 16px',
                border: '2px solid #e5e7eb',
                borderRadius: '10px',
                fontSize: '15px',
                transition: 'border-color 0.3s',
                outline: 'none',
                cursor: 'pointer',
                backgroundColor: 'white',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = '#667eea'}
              onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
            >
              <option value="all">Todos los estados</option>
              <option value="Alive">Vivo</option>
              <option value="Dead">Muerto</option>
              <option value="unknown">Desconocido</option>
            </select>
          </div>
        </div>
      </div>

      {/* Información de resultados */}
      <p style={{
        marginBottom: '25px',
        color: '#4b5563',
        fontSize: '16px',
        fontWeight: '500',
        textAlign: 'center'
      }}>
        Mostrando <strong style={{ fontSize: '18px' }}>{totalCharacters}</strong> de <strong style={{ fontSize: '18px' }}>{characters.length}</strong> personajes
      </p>

      {/* Lista de personajes */}
      {filteredCharacters.length === 0 ? (
        <div style={{
          background: 'white',
          padding: '60px 40px',
          borderRadius: '15px',
          textAlign: 'center',
          boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
        }}>
          <p style={{ fontSize: '18px', color: '#666' }}>No se encontraron resultados que coincidan con los filtros aplicados.</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '25px'
        }}>
          {filteredCharacters.map((character) => (
            <div
              key={character.id}
              style={{
                background: 'white',
                borderRadius: '15px',
                overflow: 'hidden',
                boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
                transition: 'transform 0.3s, box-shadow 0.3s',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.25)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
              }}
            >
              <div style={{ position: 'relative', overflow: 'hidden' }}>
                <img
                  src={character.image}
                  alt={character.name}
                  style={{
                    width: '100%',
                    height: '280px',
                    objectFit: 'cover',
                    transition: 'transform 0.3s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
              </div>
              <div style={{ padding: '20px' }}>
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  marginBottom: '15px',
                  color: '#1f2937'
                }}>{character.name}</h3>
                <div style={{ marginBottom: '12px' }}>
                  <strong style={{ color: '#6b7280', fontSize: '14px' }}>Estado:</strong>{' '}
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '6px 14px',
                      borderRadius: '20px',
                      color: 'white',
                      fontWeight: '600',
                      fontSize: '13px',
                      marginLeft: '8px',
                      background:
                        character.status === 'Alive'
                          ? 'linear-gradient(135deg, #10b981 0%, #34d399 100%)'
                          : character.status === 'Dead'
                          ? 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)'
                          : 'linear-gradient(135deg, #6b7280 0%, #9ca3af 100%)',
                    }}
                  >
                    {character.status === 'unknown' ? 'Desconocido' : character.status === 'Alive' ? 'Vivo' : 'Muerto'}
                  </span>
                </div>
                <p style={{ color: '#6b7280', marginBottom: '8px', fontSize: '15px' }}>
                  <strong style={{ color: '#374151' }}>Especie:</strong> {character.species}
                </p>
                <p style={{ color: '#6b7280', fontSize: '15px' }}>
                  <strong style={{ color: '#374151' }}>Género:</strong> {character.gender}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
      </div>
    </div>
  );
}
