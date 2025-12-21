'use client';

import { useState } from 'react';
import { ArrowLeft, Target, DollarSign, Calendar, Zap } from 'lucide-react';
import Link from 'next/link';

export default function CreateCampaignPage() {
  const [step, setStep] = useState(1);
  const [campaignData, setCampaignData] = useState({
    name: '',
    objective: '',
    budget: '',
    duration: ''
  });

  const handleSubmit = () => {
    alert('🚀 Campaign created successfully!\n\nYour campaign is now active and will start driving traffic to your events.');
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <Link href="/marketing" className="flex items-center text-purple-600 hover:text-purple-800 mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Marketing
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Create Marketing Campaign</h1>
        <p className="text-gray-600">Launch targeted campaigns to boost your ticket sales</p>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {[1, 2, 3].map((stepNum) => (
                <div key={stepNum} className={`flex items-center ${stepNum < 3 ? 'flex-1' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step >= stepNum ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {stepNum}
                  </div>
                  {stepNum < 3 && <div className="flex-1 h-0.5 mx-4 bg-gray-200" />}
                </div>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              Step {step} of 3: {step === 1 ? 'Campaign Basics' : step === 2 ? 'Targeting & Budget' : 'Review & Launch'}
            </div>
          </div>

          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold">Campaign Basics</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Campaign Name</label>
                <input
                  type="text"
                  value={campaignData.name}
                  onChange={(e) => setCampaignData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Miami NYE Event Promotion"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Campaign Objective</label>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { id: 'ticket_sales', name: 'Drive Ticket Sales', icon: Target, desc: 'Focus on converting fans to buyers' },
                    { id: 'awareness', name: 'Build Awareness', icon: Zap, desc: 'Reach new potential fans' },
                    { id: 'engagement', name: 'Fan Engagement', icon: Calendar, desc: 'Increase social interaction' },
                    { id: 'retargeting', name: 'Retarget Visitors', icon: DollarSign, desc: 'Convert past website visitors' }
                  ].map((objective) => {
                    const Icon = objective.icon;
                    return (
                      <button
                        key={objective.id}
                        onClick={() => setCampaignData(prev => ({ ...prev, objective: objective.id }))}
                        className={`p-4 border-2 rounded-lg text-left transition-all ${
                          campaignData.objective === objective.id
                            ? 'border-purple-500 bg-purple-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <Icon className="h-6 w-6 text-purple-600 mb-2" />
                        <div className="font-medium">{objective.name}</div>
                        <div className="text-sm text-gray-600">{objective.desc}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold">Budget & Targeting</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Budget</label>
                  <select
                    value={campaignData.budget}
                    onChange={(e) => setCampaignData(prev => ({ ...prev, budget: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    <option value="">Select budget</option>
                    <option value="100">$100 - Small test</option>
                    <option value="500">$500 - Medium reach</option>
                    <option value="1000">$1,000 - High impact</option>
                    <option value="2500">$2,500 - Maximum reach</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                  <select
                    value={campaignData.duration}
                    onChange={(e) => setCampaignData(prev => ({ ...prev, duration: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    <option value="">Select duration</option>
                    <option value="3">3 days</option>
                    <option value="7">1 week</option>
                    <option value="14">2 weeks</option>
                    <option value="30">1 month</option>
                  </select>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">📊 Estimated Results</h3>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="font-medium text-blue-900">Reach</div>
                    <div className="text-blue-700">15,000 - 25,000</div>
                  </div>
                  <div>
                    <div className="font-medium text-blue-900">Clicks</div>
                    <div className="text-blue-700">750 - 1,250</div>
                  </div>
                  <div>
                    <div className="font-medium text-blue-900">Est. Tickets</div>
                    <div className="text-blue-700">45 - 75</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold">Review & Launch</h2>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold mb-3">Campaign Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Campaign Name:</span>
                    <span className="font-medium">{campaignData.name || 'Untitled Campaign'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Objective:</span>
                    <span className="font-medium capitalize">{campaignData.objective?.replace('_', ' ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Budget:</span>
                    <span className="font-medium">${campaignData.budget}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span className="font-medium">{campaignData.duration} days</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
              >
                🚀 Launch Campaign
              </button>
            </div>
          )}

          <div className="flex justify-between mt-8">
            <button
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 disabled:opacity-50"
            >
              Previous
            </button>
            
            {step < 3 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
              >
                Next
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
