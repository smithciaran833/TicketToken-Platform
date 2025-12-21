'use client'

import React, { useState } from 'react'
import Sidebar from '@/components/layout/Sidebar'
import { 
  Users, 
  Plus, 
  Search, 
  Shield,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Mail,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  UserCheck,
  Scan,
  Star
} from 'lucide-react'

const staffMembers = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Security Manager",
    email: "sarah.j@electricparadise.com",
    phone: "+1 (305) 555-0123",
    status: "active",
    gateAssignment: "Main Entrance",
    shifts: 12,
    lastWorked: "2024-06-20",
    rating: 4.9,
    certifications: ["Security License", "First Aid"],
    hourlyRate: 28
  },
  {
    id: 2,
    name: "Mike Rodriguez",
    role: "Gate Operator",
    email: "mike.r@electricparadise.com", 
    phone: "+1 (305) 555-0124",
    status: "active",
    gateAssignment: "VIP Entrance",
    shifts: 8,
    lastWorked: "2024-06-19",
    rating: 4.7,
    certifications: ["Crowd Control"],
    hourlyRate: 22
  },
  {
    id: 3,
    name: "Lisa Chen",
    role: "Ticket Scanner",
    email: "lisa.c@electricparadise.com",
    phone: "+1 (305) 555-0125", 
    status: "off_duty",
    gateAssignment: "Side Entrance",
    shifts: 6,
    lastWorked: "2024-06-15",
    rating: 4.8,
    certifications: ["Customer Service"],
    hourlyRate: 18
  },
  {
    id: 4,
    name: "David Park",
    role: "Supervisor",
    email: "david.p@electricparadise.com",
    phone: "+1 (305) 555-0126",
    status: "active", 
    gateAssignment: "All Areas",
    shifts: 15,
    lastWorked: "2024-06-21",
    rating: 4.9,
    certifications: ["Security License", "Management", "First Aid"],
    hourlyRate: 32
  }
]

const gateAssignments = [
  {
    id: 1,
    name: "Main Entrance",
    capacity: 500,
    currentStaff: 3,
    requiredStaff: 4,
    status: "understaffed",
    nextEvent: "Tonight at 8:00 PM",
    staffMembers: ["Sarah Johnson", "Mike Rodriguez", "Lisa Chen"]
  },
  {
    id: 2,
    name: "VIP Entrance", 
    capacity: 100,
    currentStaff: 2,
    requiredStaff: 2,
    status: "optimal",
    nextEvent: "Tonight at 8:00 PM",
    staffMembers: ["David Park", "Sarah Johnson"]
  },
  {
    id: 3,
    name: "Side Entrance",
    capacity: 200,
    currentStaff: 1,
    requiredStaff: 2,
    status: "understaffed",
    nextEvent: "Tonight at 8:00 PM",
    staffMembers: ["Lisa Chen"]
  },
  {
    id: 4,
    name: "Emergency Exit",
    capacity: 150,
    currentStaff: 2,
    requiredStaff: 1,
    status: "overstaffed",
    nextEvent: "Tonight at 8:00 PM",
    staffMembers: ["Mike Rodriguez", "David Park"]
  }
]

export default function StaffPage() {
  const [activeTab, setActiveTab] = useState('staff')
  const [showAddStaff, setShowAddStaff] = useState(false)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'off_duty': return 'bg-gray-100 text-gray-800'
      case 'optimal': return 'bg-green-100 text-green-800'
      case 'understaffed': return 'bg-red-100 text-red-800'
      case 'overstaffed': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />
      case 'off_duty': return <XCircle className="w-4 h-4" />
      case 'optimal': return <CheckCircle className="w-4 h-4" />
      case 'understaffed': return <AlertCircle className="w-4 h-4" />
      case 'overstaffed': return <AlertCircle className="w-4 h-4" />
      default: return <AlertCircle className="w-4 h-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="ml-64 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Staff Management</h1>
            <p className="text-gray-600">Manage your venue staff and gate assignments</p>
          </div>
          <button 
            onClick={() => setShowAddStaff(true)}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add Staff Member</span>
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Total Staff', value: '24', icon: Users, color: 'text-purple-600' },
            { title: 'On Duty', value: '18', icon: UserCheck, color: 'text-green-600' },
            { title: 'Gate Assignments', value: '4', icon: MapPin, color: 'text-blue-600' },
            { title: 'Avg Rating', value: '4.8', icon: Star, color: 'text-yellow-600' }
          ].map((metric, index) => {
            const Icon = metric.icon
            return (
              <div key={index} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                  </div>
                  <Icon className={`w-8 h-8 ${metric.color}`} />
                </div>
              </div>
            )
          })}
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8">
            {[
              { id: 'staff', label: 'Staff Members', count: 24 },
              { id: 'gates', label: 'Gate Assignments', count: 4 },
              { id: 'schedule', label: 'Schedule', count: 0 }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-purple-500 text-purple-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
                {tab.count > 0 && (
                  <span className="ml-2 bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Staff Members Tab */}
        {activeTab === 'staff' && (
          <div className="space-y-4">
            {staffMembers.map((member) => (
              <div key={member.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{member.name}</h3>
                      <p className="text-sm text-gray-600">{member.role}</p>
                      <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
                        <span className="flex items-center">
                          <Mail className="w-3 h-3 mr-1" />
                          {member.email}
                        </span>
                        <span className="flex items-center">
                          <Phone className="w-3 h-3 mr-1" />
                          {member.phone}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-900">${member.hourlyRate}/hr</div>
                      <div className="text-xs text-gray-600">Hourly Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-900">{member.shifts}</div>
                      <div className="text-xs text-gray-600">Shifts This Month</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-900 flex items-center">
                        <Star className="w-4 h-4 text-yellow-500 mr-1 fill-current" />
                        {member.rating}
                      </div>
                      <div className="text-xs text-gray-600">Rating</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-medium text-gray-900">{member.gateAssignment}</div>
                      <div className="text-xs text-gray-600">Current Assignment</div>
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(member.status)}`}>
                      {getStatusIcon(member.status)}
                      <span className="ml-1 capitalize">{member.status.replace('_', ' ')}</span>
                    </span>
                    <div className="flex space-x-2">
                      <button className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 flex items-center space-x-4 text-sm">
                  <span className="text-gray-600">Certifications:</span>
                  {member.certifications.map((cert, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                      {cert}
                    </span>
                  ))}
                  <span className="text-gray-600 ml-4">Last worked: {member.lastWorked}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Gate Assignments Tab */}
        {activeTab === 'gates' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {gateAssignments.map((gate) => (
              <div key={gate.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{gate.name}</h3>
                    <p className="text-sm text-gray-600">Capacity: {gate.capacity} people</p>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(gate.status)}`}>
                    {getStatusIcon(gate.status)}
                    <span className="ml-1 capitalize">{gate.status}</span>
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{gate.currentStaff}</div>
                    <div className="text-sm text-gray-600">Current Staff</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{gate.requiredStaff}</div>
                    <div className="text-sm text-gray-600">Required Staff</div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Staffing Level</span>
                    <span className="font-medium">{Math.round((gate.currentStaff / gate.requiredStaff) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        gate.currentStaff < gate.requiredStaff ? 'bg-red-500' :
                        gate.currentStaff > gate.requiredStaff ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${Math.min((gate.currentStaff / gate.requiredStaff) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-sm text-gray-600 mb-2">Assigned Staff:</div>
                  <div className="flex flex-wrap gap-2">
                    {gate.staffMembers.map((staff, index) => (
                      <span key={index} className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">
                        {staff}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="text-sm text-gray-600 mb-4">
                  Next Event: {gate.nextEvent}
                </div>
                
                <button className="w-full bg-purple-600 text-white py-2 rounded-lg font-medium hover:bg-purple-700">
                  Manage Assignment
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Schedule Tab */}
        {activeTab === 'schedule' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Staff Schedule</h3>
            <div className="text-center py-8">
              <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Schedule management coming soon...</p>
            </div>
          </div>
        )}

        {/* Add Staff Modal */}
        {showAddStaff && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-2xl">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Add Staff Member</h2>
                <button 
                  onClick={() => setShowAddStaff(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                      <option>Security Manager</option>
                      <option>Gate Operator</option>
                      <option>Ticket Scanner</option>
                      <option>Supervisor</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input type="email" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <input type="tel" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Hourly Rate</label>
                    <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="25" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Gate Assignment</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                      <option>Main Entrance</option>
                      <option>VIP Entrance</option>
                      <option>Side Entrance</option>
                      <option>Emergency Exit</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end space-x-4">
                  <button type="button" onClick={() => setShowAddStaff(false)} className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                    Cancel
                  </button>
                  <button type="submit" className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700">
                    Add Staff Member
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
