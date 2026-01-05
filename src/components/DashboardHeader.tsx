import React from 'react';

interface DashboardHeaderProps {
  title: string;
  subtitle?: string;
}

/**
 * Encabezado del dashboard
 */
export default function DashboardHeader({
  title,
  subtitle,
}: DashboardHeaderProps) {
  return (
    <header className="mb-6">
      <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
      {subtitle && (
        <p className="text-gray-600 mt-2">{subtitle}</p>
      )}
    </header>
  );
}
