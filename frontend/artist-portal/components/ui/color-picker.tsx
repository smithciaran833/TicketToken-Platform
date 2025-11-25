'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
  label?: string;
}

const PRESET_COLORS = [
  '#3B82F6', // Blue
  '#8B5CF6', // Purple  
  '#10B981', // Green
  '#F59E0B', // Yellow
  '#EF4444', // Red
  '#F97316', // Orange
  '#EC4899', // Pink
  '#6B7280', // Gray
  '#14B8A6', // Teal
  '#8B5A2B', // Brown
  '#DC2626', // Dark Red
  '#1E40AF', // Dark Blue
];

export default function ColorPicker({ value, onChange, label }: ColorPickerProps) {
  const [customColor, setCustomColor] = useState(value);

  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      
      {/* Preset Colors */}
      <div className="grid grid-cols-6 gap-2 mb-3">
        {PRESET_COLORS.map((color) => (
          <button
            key={color}
            type="button"
            onClick={() => onChange(color)}
            className="relative w-8 h-8 rounded-full border-2 border-gray-200 hover:scale-110 transition-transform"
            style={{ backgroundColor: color }}
          >
            {value === color && (
              <Check className="absolute inset-0 m-auto h-4 w-4 text-white" />
            )}
          </button>
        ))}
      </div>

      {/* Custom Color Input */}
      <div className="flex items-center space-x-2">
        <input
          type="color"
          value={customColor}
          onChange={(e) => {
            setCustomColor(e.target.value);
            onChange(e.target.value);
          }}
          className="w-8 h-8 border border-gray-300 rounded cursor-pointer"
        />
        <span className="text-sm text-gray-600">Custom color</span>
      </div>
    </div>
  );
}
