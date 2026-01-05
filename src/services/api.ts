import {
  Character,
  CharacterApiResponse,
  CharacterStats,
  ApiError,
} from '@/types';

const API_BASE_URL = 'https://rickandmortyapi.com/api';

/**
 * Obtiene todos los personajes de la API
 * Maneja paginación automáticamente
 */
export async function getCharacters(): Promise<Character[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/character`);

    if (!response.ok) {
      throw new ApiError(
        response.status,
        `Error al obtener personajes: ${response.statusText}`
      );
    }

    const data: CharacterApiResponse = await response.json();
    return data.results;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(500, 'Error inesperado al conectar con la API');
  }
}

/**
 * Obtiene un personaje específico por ID
 */
export async function getCharacterById(id: number): Promise<Character> {
  try {
    const response = await fetch(`${API_BASE_URL}/character/${id}`);

    if (!response.ok) {
      if (response.status === 404) {
        throw new ApiError(404, 'Personaje no encontrado');
      }
      throw new ApiError(
        response.status,
        `Error al obtener personaje: ${response.statusText}`
      );
    }

    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(500, 'Error inesperado al conectar con la API');
  }
}

/**
 * Busca personajes por nombre
 */
export async function searchCharacters(name: string): Promise<Character[]> {
  if (!name.trim()) {
    return [];
  }

  try {
    const response = await fetch(
      `${API_BASE_URL}/character/?name=${encodeURIComponent(name)}`
    );

    if (!response.ok) {
      if (response.status === 404) {
        return [];
      }
      throw new ApiError(
        response.status,
        `Error al buscar personajes: ${response.statusText}`
      );
    }

    const data: CharacterApiResponse = await response.json();
    return data.results;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(500, 'Error inesperado al conectar con la API');
  }
}

/**
 * Calcula estadísticas de una lista de personajes
 */
export function calculateCharacterStats(characters: Character[]): CharacterStats {
  return {
    total: characters.length,
    alive: characters.filter((c) => c.status === 'Alive').length,
    dead: characters.filter((c) => c.status === 'Dead').length,
    unknown: characters.filter((c) => c.status === 'unknown').length,
  };
}
