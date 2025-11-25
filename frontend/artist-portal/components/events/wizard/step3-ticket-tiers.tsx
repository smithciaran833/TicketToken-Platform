'use client';

import { useState } from 'react';
import { EventFormData, TicketTierForm } from '@/lib/types/events';
import TierCard from '../tiers/tier-card';
import TierFormModal from '../tiers/tier-form-modal';
import { Plus, Zap, Info } from 'lucide-react';

interface Step3Props {
  data: Partial<EventFormData>;
  updateData: (data: Partial<EventFormData>) => void;
  errors: Record<string, string>;
}

const TIER_TEMPLATES = [
  {
    name: 'General Admission',
    description: 'Standard entry with basic access',
    price: 50,
    quantity: 1000,
    color: '#3B82F6',
    perks: ['Entry Access', 'Dance Floor Access']
  },
  {
    name: 'VIP Experience',
    description: 'Premium access with exclusive perks',
    price: 150,
    quantity: 200,
    color: '#F59E0B',
    perks: ['VIP Area Access', 'Premium Bar', 'Fast Track Entry', 'Meet & Greet']
  },
  {
    name: 'Ultra VIP',
    description: 'Ultimate luxury experience',
    price: 300,
    quantity: 50,
    color: '#8B5CF6',
    perks: ['Private Booth', 'Bottle Service', 'Backstage Access', 'Signed Merchandise', 'Photo Opportunity']
  }
];

export default function Step3TicketTiers({ data, updateData, errors }: Step3Props) {
  const [tiers, setTiers] = useState<TicketTierForm[]>(data.ticketTiers || []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTier, setEditingTier] = useState<TicketTierForm | undefined>();

  const updateTiers = (newTiers: TicketTierForm[]) => {
    setTiers(newTiers);
    updateData({ ticketTiers: newTiers });
  };

  const handleSaveTier = (tier: TicketTierForm) => {
    if (editingTier) {
      // Editing existing tier
      updateTiers(tiers.map(t => t.id === tier.id ? tier : t));
    } else {
      // Adding new tier
      updateTiers([...tiers, tier]);
    }
    setEditingTier(undefined);
  };

  const handleEditTier = (tier: TicketTierForm) => {
    setEditingTier(tier);
    setIsModalOpen(true);
  };

  const handleDeleteTier = (id: string) => {
    updateTiers(tiers.filter(t => t.id !== id));
  };

  const handleDuplicateTier = (tier: TicketTierForm) => {
    const duplicated = {
      ...tier,
      id: Date.now().toString(),
      name: `${tier.name} (Copy)`
    };
    updateTiers([...tiers, duplicated]);
  };

  const addTemplateeTier = (template: any) => {
    const newTier: TicketTierForm = {
      id: Date.now().toString(),
      ...template,
      maxPerPerson: 4,
      presaleAccess: false,
      salesStart: '',
      salesEnd: '',
      transferable: true,
      refundable: false,
      resaleRoyalty: 5
    };
    updateTiers([...tiers, newTier]);
  };

  const totalTickets = tiers.reduce((sum, tier) => sum + tier.quantity, 0);
  const totalRevenue = tiers.reduce((sum, tier) => sum + (tier.price * tier.quantity), 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Ticket Tiers</h2>
        <p className="text-gray-600 mt-1">Create different ticket types with unique pricing and perks</p>
      </div>

      {/* Quick Stats */}
      {tiers.length > 0 && (
        <div className="grid grid-cols-3 gap-4 p-4 bg-purple-50 rounded-lg">
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-900">{tiers.length}</div>
            <div className="text-sm text-purple-600">Tiers Created</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-900">{totalTickets.toLocaleString()}</div>
            <div className="text-sm text-purple-600">Total Tickets</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-900">${totalRevenue.toLocaleString()}</div>
            <div className="text-sm text-purple-600">Max Revenue</div>
          </div>
        </div>
      )}

      {/* Template Tiers */}
      {tiers.length === 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="flex items-start mb-4">
            <Zap className="h-5 w-5 text-blue-600 mt-0.5 mr-2" />
            <div>
              <h3 className="text-sm font-medium text-blue-900">Quick Start Templates</h3>
              <p className="text-sm text-blue-700 mt-1">
                Get started fast with proven tier structures, or create your own from scratch
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TIER_TEMPLATES.map((template, index) => (
              <div key={index} className="bg-white border border-blue-200 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <div 
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: template.color }}
                  />
                  <h4 className="font-medium text-gray-900">{template.name}</h4>
                </div>
                <p className="text-sm text-gray-600 mb-2">{template.description}</p>
                <div className="text-lg font-bold text-gray-900 mb-2">${template.price}</div>
                <div className="text-xs text-gray-500 mb-3">
                  {template.perks.slice(0, 2).join(', ')}
                  {template.perks.length > 2 && ` +${template.perks.length - 2} more`}
                </div>
                <button
                  onClick={() => addTemplateeTier(template)}
                  className="w-full px-3 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Add This Tier
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => {
            setEditingTier(undefined);
            setIsModalOpen(true);
          }}
          className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Plus className="h-5 w-5 mr-2" />
          Create Custom Tier
        </button>

        {tiers.length > 0 && (
          <div className="text-sm text-gray-600">
            {tiers.length} tier{tiers.length !== 1 ? 's' : ''} configured
          </div>
        )}
      </div>

      {/* Tiers Grid */}
      {tiers.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tiers.map((tier, index) => (
            <TierCard
              key={tier.id}
              tier={tier}
              index={index}
              onEdit={() => handleEditTier(tier)}
              onDelete={() => handleDeleteTier(tier.id!)}
              onDuplicate={() => handleDuplicateTier(tier)}
            />
          ))}
        </div>
      )}

      {/* Validation Errors */}
      {errors.ticketTiers && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 text-sm">{errors.ticketTiers}</p>
        </div>
      )}

      {/* Pro Tips */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <div className="flex items-start">
          <Info className="h-5 w-5 text-gray-600 mt-0.5 mr-2" />
          <div>
            <h4 className="text-sm font-medium text-gray-900">Pro Tips for Ticket Tiers</h4>
            <ul className="text-sm text-gray-600 mt-1 space-y-1">
              <li>• Create scarcity with limited VIP tiers (10-20% of total capacity)</li>
              <li>• Use color coding to help fans identify tiers quickly</li>
              <li>• Include 3-5 meaningful perks that justify price differences</li>
              <li>• Set resale royalties to earn from secondary market sales</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Tier Form Modal */}
      <TierFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTier}
        tier={editingTier}
        isEditing={!!editingTier}
      />
    </div>
  );
}
