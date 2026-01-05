import React from 'react';
import { Character } from '@/types';

interface CharacterCardProps {
  character: Character;
  onClick?: () => void;
}

/**
 * Componente para mostrar información de un personaje
 */
export default function CharacterCard({
  character,
  onClick,
}: CharacterCardProps) {
  return (
    <div
      onClick={onClick}
      className="rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
    >
      <img
        src={character.image}
        alt={character.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-900">{character.name}</h2>
        <p className="text-sm text-gray-600 mt-1">
          <span className="font-semibold">Estado:</span> {character.status}
        </p>
        <p className="text-sm text-gray-600">
          <span className="font-semibold">Especie:</span> {character.species}
        </p>
        <p className="text-sm text-gray-600">
          <span className="font-semibold">Género:</span> {character.gender}
        </p>
      </div>
    </div>
  );
}
