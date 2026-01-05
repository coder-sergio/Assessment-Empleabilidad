/**
 * Interfaz que representa un personaje de Rick and Morty
 */
export interface Character {
  id: number;
  name: string;
  status: 'Alive' | 'Dead' | 'unknown';
  species: string;
  type: string;
  gender: 'Male' | 'Female' | 'Genderless' | 'unknown';
  origin: Location;
  location: Location;
  image: string;
  episode: string[];
  url: string;
  created: string;
}

/**
 * Interfaz para ubicaciones (origin/location)
 */
export interface Location {
  name: string;
  url: string;
}

/**
 * Interfaz para la respuesta de la API de personajes
 */
export interface CharacterApiResponse {
  info: ApiInfo;
  results: Character[];
}

/**
 * Información de paginación de la API
 */
export interface ApiInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

/**
 * Estadísticas de personajes
 */
export interface CharacterStats {
  total: number;
  alive: number;
  dead: number;
  unknown: number;
}

/**
 * Error personalizado de la API
 */
export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}
