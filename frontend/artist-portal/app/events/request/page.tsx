'use client';

import { useState } from 'react';
import { ArrowLeft, Send, MapPin, Calendar, Users, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function EventRequestPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    venue: '',
    email: '',
    date: '',
    attendance: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Request Sent Successfully! 🎉</h1>
            <p className="text-gray-600 mb-6">
              Your venue request has been submitted to <strong>{formData.venue}</strong>. 
              They typically respond within 24-48 hours.
            </p>
            
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-blue-900 mb-2">What happens next?</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>✅ Venue reviews your request and artist profile</li>
                <li>📧 You'll receive an email notification with their response</li>
                <li>📅 If accepted, you can coordinate event details</li>
                <li>🎫 Event goes live on TicketToken for ticket sales</li>
              </ul>
            </div>

            <div className="flex space-x-3">
              <Link
                href="/events"
                className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Events
              </Link>
              <button
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Send Another Request
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <Link href="/events" className="flex items-center text-purple-600 hover:text-purple-800 mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Events
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Request Venue Performance</h1>
        <p className="text-gray-600">Send a performance request directly to venues in your area</p>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Venue Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.venue}
                  onChange={(e) => setFormData(prev => ({ ...prev, venue: e.target.value }))}
                  placeholder="e.g., Club Space Miami"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="booking@venue.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expected Attendance
                </label>
                <select
                  value={formData.attendance}
                  onChange={(e) => setFormData(prev => ({ ...prev, attendance: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select range</option>
                  <option value="100-300">100-300 people</option>
                  <option value="300-500">300-500 people</option>
                  <option value="500-1000">500-1,000 people</option>
                  <option value="1000+">1,000+ people</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message to Venue *
              </label>
              <textarea
                rows={6}
                required
                value={formData.message}
                onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                placeholder="Hi! I'm DJ Nexus, a progressive house producer based in Miami. I'd love to perform at your venue and think my style would be perfect for your crowd. I have a strong local following and consistently draw 500+ fans to my shows. 

I'm available for the date mentioned above and am flexible on set times. My technical rider is minimal - I typically perform with CDJs and a mixer.

Looking forward to hearing from you!"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
              />
              <p className="text-xs text-gray-500 mt-1">
                Tip: Include your music style, local following, and any previous venue experience
              </p>
            </div>

            <div className="bg-purple-50 rounded-lg p-4">
              <h3 className="font-semibold text-purple-900 mb-2">📋 Your Artist Profile Will Include:</h3>
              <ul className="text-sm text-purple-800 space-y-1">
                <li>• Your music samples and streaming links</li>
                <li>• Performance history and fan metrics</li>
                <li>• Social media following and engagement</li>
                <li>• Professional photos and press kit</li>
              </ul>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium"
            >
              <Send className="h-5 w-5 mr-2" />
              Send Performance Request
            </button>
          </form>
        </div>

        <div className="mt-6 bg-gray-50 rounded-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-2">💡 Pro Tips for Venue Requests:</h3>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Research the venue's music style and typical crowd</li>
            <li>• Mention specific dates when you're available</li>
            <li>• Include links to your best tracks or recent performances</li>
            <li>• Be professional but show your personality</li>
            <li>• Follow up if you don't hear back within a week</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
