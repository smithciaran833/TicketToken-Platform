'use client';

import { useState, useEffect } from 'react';
import { TicketTierForm } from '@/lib/types/events';
import ColorPicker from '@/components/ui/color-picker';
import { 
  X, 
  Plus, 
  Trash2, 
  Gift, 
  DollarSign, 
  Users, 
  Clock,
  Settings,
  Zap
} from 'lucide-react';

interface TierFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (tier: TicketTierForm) => void;
  tier?: TicketTierForm;
  isEditing?: boolean;
}

const DEFAULT_TIER: Partial<TicketTierForm> = {
  name: '',
  description: '',
  price: 50,
  quantity: 100,
  maxPerPerson: 4,
  perks: [],
  color: '#8B5CF6',
  presaleAccess: false,
  salesStart: '',
  salesEnd: '',
  transferable: true,
  refundable: false,
  resaleRoyalty: 5
};

const SUGGESTED_PERKS = [
  'Entry Access',
  'VIP Area Access',
  'Meet & Greet',
  'Premium Bar',
  'Fast Track Entry',
  'Backstage Access',
  'Signed Merchandise',
  'Photo Opportunity',
  'Exclusive Content',
  'Priority Seating',
  'Bottle Service',
  'Private Booth',
  'Sound Check Access',
  'Artist Q&A',
  'Exclusive Merch',
  'Complimentary Drinks',
  'Valet Parking',
  'Private Restrooms'
];

export default function TierFormModal({ isOpen, onClose, onSave, tier, isEditing }: TierFormModalProps) {
  const [formData, setFormData] = useState<TicketTierForm>(
    tier || { ...DEFAULT_TIER, id: Date.now().toString() } as TicketTierForm
  );
  const [newPerk, setNewPerk] = useState('');

  useEffect(() => {
    if (tier) {
      setFormData(tier);
    } else {
      setFormData({ ...DEFAULT_TIER, id: Date.now().toString() } as TicketTierForm);
    }
  }, [tier]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  const addPerk = (perk: string) => {
    if (perk && !formData.perks.includes(perk)) {
      setFormData(prev => ({
        ...prev,
        perks: [...prev.perks, perk]
      }));
    }
    setNewPerk('');
  };

  const removePerk = (index: number) => {
    setFormData(prev => ({
      ...prev,
      perks: prev.perks.filter((_, i) => i !== index)
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-bold text-gray-900">
            {isEditing ? 'Edit Ticket Tier' : 'Create New Ticket Tier'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Basic Info */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tier Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., VIP Experience, General Admission"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Describe what's included in this tier..."
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>

                  <ColorPicker
                    value={formData.color}
                    onChange={(color) => setFormData(prev => ({ ...prev, color }))}
                    label="Tier Color"
                  />
                </div>
              </div>

              {/* Pricing */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <DollarSign className="h-5 w-5 mr-2 text-green-600" />
                  Pricing & Quantity
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Price ($) *
                    </label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData(prev => ({ ...prev, price: parseFloat(e.target.value) }))}
                      min="0"
                      step="0.01"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity *
                    </label>
                    <input
                      type="number"
                      value={formData.quantity}
                      onChange={(e) => setFormData(prev => ({ ...prev, quantity: parseInt(e.target.value) }))}
                      min="1"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Max per Person
                    </label>
                    <input
                      type="number"
                      value={formData.maxPerPerson}
                      onChange={(e) => setFormData(prev => ({ ...prev, maxPerPerson: parseInt(e.target.value) }))}
                      min="1"
                      max="20"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Resale Royalty (%)
                    </label>
                    <input
                      type="number"
                      value={formData.resaleRoyalty}
                      onChange={(e) => setFormData(prev => ({ ...prev, resaleRoyalty: parseInt(e.target.value) }))}
                      min="0"
                      max="20"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Perks */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Gift className="h-5 w-5 mr-2 text-purple-600" />
                  Perks & Benefits
                </h3>

                {/* Current Perks */}
                <div className="space-y-2 mb-4">
                  {formData.perks.map((perk, index) => (
                    <div key={index} className="flex items-center justify-between bg-purple-50 px-3 py-2 rounded-md">
                      <span className="text-sm text-purple-900">{perk}</span>
                      <button
                        type="button"
                        onClick={() => removePerk(index)}
                        className="text-purple-600 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add New Perk */}
                <div className="flex space-x-2 mb-4">
                  <input
                    type="text"
                    value={newPerk}
                    onChange={(e) => setNewPerk(e.target.value)}
                    placeholder="Add custom perk..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addPerk(newPerk))}
                  />
                  <button
                    type="button"
                    onClick={() => addPerk(newPerk)}
                    className="px-3 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {/* Suggested Perks */}
                <div>
                  <p className="text-sm text-gray-600 mb-2">Quick add popular perks:</p>
                  <div className="flex flex-wrap gap-1">
                    {SUGGESTED_PERKS.filter(perk => !formData.perks.includes(perk)).slice(0, 8).map((perk) => (
                      <button
                        key={perk}
                        type="button"
                        onClick={() => addPerk(perk)}
                        className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded hover:bg-purple-100 hover:text-purple-700"
                      >
                        + {perk}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Settings */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Settings className="h-5 w-5 mr-2 text-gray-600" />
                  Settings
                </h3>

                <div className="space-y-4">
                  {/* Sale Timing */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Sales Start
                      </label>
                      <input
                        type="datetime-local"
                        value={formData.salesStart}
                        onChange={(e) => setFormData(prev => ({ ...prev, salesStart: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Sales End
                      </label>
                      <input
                        type="datetime-local"
                        value={formData.salesEnd}
                        onChange={(e) => setFormData(prev => ({ ...prev, salesEnd: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Checkboxes */}
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.presaleAccess}
                        onChange={(e) => setFormData(prev => ({ ...prev, presaleAccess: e.target.checked }))}
                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Enable presale access</span>
                    </label>

                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.transferable}
                        onChange={(e) => setFormData(prev => ({ ...prev, transferable: e.target.checked }))}
                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Allow ticket transfers</span>
                    </label>

                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.refundable}
                        onChange={(e) => setFormData(prev => ({ ...prev, refundable: e.target.checked }))}
                        className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">Allow refunds</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end space-x-3 mt-8 pt-6 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
            >
              {isEditing ? 'Update Tier' : 'Create Tier'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
