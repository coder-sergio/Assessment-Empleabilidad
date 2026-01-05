import React from 'react';

type StatsCardVariant = 'success' | 'danger' | 'warning' | 'default';

interface StatsCardProps {
  title: string;
  value: number;
  variant?: StatsCardVariant;
}

/**
 * Tarjeta de estadísticas
 */
export default function StatsCard({
  title,
  value,
  variant = 'default',
}: StatsCardProps) {
  const colorMap: Record<StatsCardVariant, string> = {
    success: 'text-green-600',
    danger: 'text-red-600',
    warning: 'text-yellow-600',
    default: 'text-gray-900',
  };

  const bgColorMap: Record<StatsCardVariant, string> = {
    success: 'bg-green-50',
    danger: 'bg-red-50',
    warning: 'bg-yellow-50',
    default: 'bg-gray-50',
  };

  return (
    <div className={`rounded-lg p-4 border border-gray-200 ${bgColorMap[variant]}`}>
      <h6 className="text-sm font-medium text-gray-600">{title}</h6>
      <p className={`text-3xl font-bold mt-2 ${colorMap[variant]}`}>
        {value}
      </p>
    </div>
  );
}
