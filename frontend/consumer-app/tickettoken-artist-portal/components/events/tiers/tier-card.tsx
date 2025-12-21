'use client';

import { TicketTierForm } from '@/lib/types/events';
import { formatCurrency } from '@/lib/utils';
import { 
  Edit2, 
  Trash2, 
  Users, 
  Clock, 
  Gift, 
  Star,
  ArrowUpDown,
  Copy
} from 'lucide-react';

interface TierCardProps {
  tier: TicketTierForm;
  onEdit: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
  index: number;
}

export default function TierCard({ tier, onEdit, onDelete, onDuplicate, index }: TierCardProps) {
  const soldPercentage = 0; // Will be calculated from real data
  
  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-200">
      {/* Tier Color Header */}
      <div 
        className="h-2"
        style={{ backgroundColor: tier.color }}
      />
      
      <div className="p-6">
        {/* Header with actions */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center space-x-3">
            <div 
              className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
              style={{ backgroundColor: tier.color }}
            />
            <div>
              <h3 className="font-semibold text-gray-900">{tier.name}</h3>
              <p className="text-sm text-gray-600">{tier.description}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <button
              onClick={onEdit}
              className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded"
              title="Edit tier"
            >
              <Edit2 className="h-4 w-4" />
            </button>
            <button
              onClick={onDuplicate}
              className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded"
              title="Duplicate tier"
            >
              <Copy className="h-4 w-4" />
            </button>
            <button
              onClick={onDelete}
              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
              title="Delete tier"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Price and Quantity */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <div className="text-2xl font-bold text-gray-900">
              {formatCurrency(tier.price)}
            </div>
            <div className="text-sm text-gray-600">Price per ticket</div>
          </div>
          <div>
            <div className="flex items-center text-xl font-semibold text-gray-900">
              <Users className="h-5 w-5 mr-1 text-gray-400" />
              {tier.quantity}
            </div>
            <div className="text-sm text-gray-600">Available tickets</div>
          </div>
        </div>

        {/* Progress Bar (for live events) */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Sales Progress</span>
            <span>{soldPercentage}% sold</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="h-2 rounded-full transition-all duration-300"
              style={{ 
                width: `${soldPercentage}%`,
                backgroundColor: tier.color 
              }}
            />
          </div>
        </div>

        {/* Perks */}
        {tier.perks && tier.perks.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center mb-2">
              <Gift className="h-4 w-4 text-purple-600 mr-1" />
              <span className="text-sm font-medium text-gray-700">Perks Included</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {tier.perks.slice(0, 3).map((perk, i) => (
                <span 
                  key={i}
                  className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800"
                >
                  {perk}
                </span>
              ))}
              {tier.perks.length > 3 && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                  +{tier.perks.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Settings Summary */}
        <div className="grid grid-cols-2 gap-4 text-xs text-gray-600">
          <div>
            <span className="font-medium">Max per person:</span> {tier.maxPerPerson}
          </div>
          <div>
            <span className="font-medium">Royalty:</span> {tier.resaleRoyalty}%
          </div>
          <div className="flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            {tier.presaleAccess ? 'Presale enabled' : 'General sale only'}
          </div>
          <div className="flex items-center">
            <ArrowUpDown className="h-3 w-3 mr-1" />
            {tier.transferable ? 'Transferable' : 'Non-transferable'}
          </div>
        </div>

        {/* Special Badges */}
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
          <div className="flex space-x-1">
            {tier.presaleAccess && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                <Star className="h-3 w-3 mr-1" />
                Presale
              </span>
            )}
            {tier.refundable && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Refundable
              </span>
            )}
          </div>
          
          <div className="text-xs text-gray-500">
            Tier #{index + 1}
          </div>
        </div>
      </div>
    </div>
  );
}
