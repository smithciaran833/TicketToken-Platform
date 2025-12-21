'use client';

import { useState } from 'react';
import { EventFormData } from '@/lib/types/events';
import Step1BasicInfo from './step1-basic-info';
import Step2DateVenue from './step2-date-venue';
import Step3TicketTiers from './step3-ticket-tiers';
import { ChevronLeft, ChevronRight, Check, Save } from 'lucide-react';

const STEPS = [
  { id: 1, name: 'Basic Info', description: 'Event details and description' },
  { id: 2, name: 'Date & Venue', description: 'When and where' },
  { id: 3, name: 'Ticket Tiers', description: 'Pricing and perks' },
  { id: 4, name: 'Pricing Strategy', description: 'Dynamic pricing rules' },
  { id: 5, name: 'Marketing', description: 'Promotion settings' },
];

export default function EventWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<EventFormData>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const updateFormData = (data: Partial<EventFormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
    // Clear related errors
    const newErrors = { ...errors };
    Object.keys(data).forEach(key => {
      delete newErrors[key];
    });
    setErrors(newErrors);
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!formData.title) newErrors.title = 'Event title is required';
        if (!formData.description) newErrors.description = 'Event description is required';
        if (!formData.genre) newErrors.genre = 'Genre is required';
        if (!formData.eventType) newErrors.eventType = 'Event type is required';
        if (!formData.ageRestriction) newErrors.ageRestriction = 'Age restriction is required';
        break;
      case 2:
        if (!formData.eventDate) newErrors.eventDate = 'Event date is required';
        if (!formData.eventTime) newErrors.eventTime = 'Event time is required';
        if (!formData.venue) newErrors.venue = 'Please select a venue';
        break;
      case 3:
        if (!formData.ticketTiers || formData.ticketTiers.length === 0) {
          newErrors.ticketTiers = 'Please create at least one ticket tier';
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const saveDraft = async () => {
    setSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSaving(false);
    alert('💾 Event draft saved successfully!\n\nYou can continue editing later from the Events page.');
  };

  const createEvent = async () => {
    setSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSaving(false);
    alert('🎉 Event created successfully!\n\nYour event is now live and accepting ticket sales. Tickets will be available for purchase immediately.');
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1BasicInfo data={formData} updateData={updateFormData} errors={errors} />;
      case 2:
        return <Step2DateVenue data={formData} updateData={updateFormData} errors={errors} />;
      case 3:
        return <Step3TicketTiers data={formData} updateData={updateFormData} errors={errors} />;
      case 4:
        return <div className="text-center py-12">
          <h3 className="text-lg font-semibold">🎯 Pricing Strategy</h3>
          <p className="text-gray-600 mb-4">Advanced dynamic pricing and optimization settings</p>
          <div className="text-sm text-gray-500">
            This step will include surge pricing, early bird discounts, and demand-based adjustments
          </div>
        </div>;
      case 5:
        return <div className="text-center py-12">
          <h3 className="text-lg font-semibold">📱 Marketing Settings</h3>
          <p className="text-gray-600 mb-4">Promotion, presales, and social media integration</p>
          <div className="text-sm text-gray-500">
            Configure automated marketing campaigns, presale access, and social sharing
          </div>
        </div>;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {STEPS.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                step.id < currentStep
                  ? 'bg-purple-600 border-purple-600 text-white'
                  : step.id === currentStep
                  ? 'border-purple-600 text-purple-600'
                  : 'border-gray-300 text-gray-400'
              }`}>
                {step.id < currentStep ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <span className="text-sm font-medium">{step.id}</span>
                )}
              </div>
              <div className="ml-3">
                <div className="text-sm font-medium text-gray-900">{step.name}</div>
                <div className="text-xs text-gray-500">{step.description}</div>
              </div>
              {index < STEPS.length - 1 && (
                <div className={`flex-1 ml-4 h-0.5 ${
                  step.id < currentStep ? 'bg-purple-600' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        {renderStep()}
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={prevStep}
          disabled={currentStep === 1}
          className="flex items-center px-4 py-2 text-gray-600 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Previous
        </button>

        <div className="flex space-x-3">
          <button
            onClick={saveDraft}
            disabled={saving}
            className="flex items-center px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 disabled:opacity-50"
          >
            <Save className="h-4 w-4 mr-2" />
            {saving ? 'Saving...' : 'Save Draft'}
          </button>

          {currentStep === STEPS.length ? (
            <button 
              onClick={createEvent}
              disabled={saving}
              className="flex items-center px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
            >
              <Check className="h-4 w-4 mr-1" />
              {saving ? 'Creating...' : 'Create Event'}
            </button>
          ) : (
            <button
              onClick={nextStep}
              className="flex items-center px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
