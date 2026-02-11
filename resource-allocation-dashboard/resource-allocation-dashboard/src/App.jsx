import React, { useState, useMemo, useEffect } from 'react';
import { Users, Clock, Briefcase, TrendingUp, Calendar, Settings, Bell, FileText, BarChart3, PieChart, Menu, ChevronDown, X, Mail, MapPin, Award, AlertCircle, CheckCircle } from 'lucide-react';
import { apiService } from './services/api';
import { useApi } from './hooks/useApi';

// Detailed allocation information for modals
const allocationDetails = {
  'Roadmap': {
    title: 'Investment Allocation Breakout',
    subtitle: 'Roadmap',
    description: 'Detailed breakdown for Roadmap allocation',
    totalFTE: '9.1',
    effort: '45%',
    percentOfTotal: '80',
    issues: '9',
    people: '9',
    teamGoal: 'Team Scarlet\'s Roadmap Goal: 60-100%',
    status: 'On Target',
    epics: [
      { name: 'Transition enterprise relationships', fte: '6.5', percentage: '76%', issues: '42', people: '8' },
      { name: 'Fix account penalties', fte: '1.3', percentage: '15%', issues: '18', people: '4' },
      { name: 'New Relationships', fte: '0.4', percentage: '5%', issues: '12', people: '3' },
      { name: 'Expand Opportunities', fte: '0.3', percentage: '4%', issues: '8', people: '2' },
      { name: 'Solve Infrastructure', fte: '0.1', percentage: '1%', issues: '2', people: '1' }
    ]
  },
  'Technical Debt': {
    title: 'Investment Allocation Breakout',
    subtitle: 'Technical Debt',
    description: 'Detailed breakdown for Technical Debt allocation',
    totalFTE: '3.2',
    effort: '19%',
    percentOfTotal: '42',
    issues: '24',
    people: '7',
    teamGoal: 'Team Scarlet\'s Technical Debt Goal: 15-25%',
    status: 'On Target',
    epics: [
      { name: 'Database optimization', fte: '1.8', percentage: '56%', issues: '12', people: '4' },
      { name: 'API refactoring', fte: '0.9', percentage: '28%', issues: '8', people: '2' },
      { name: 'Code cleanup', fte: '0.5', percentage: '16%', issues: '4', people: '1' }
    ]
  },
  'Bug Fixes': {
    title: 'Investment Allocation Breakout',
    subtitle: 'Bug Fixes',
    description: 'Detailed breakdown for Bug Fixes allocation',
    totalFTE: '2.1',
    effort: '18%',
    percentOfTotal: '35',
    issues: '18',
    people: '6',
    teamGoal: 'Team Scarlet\'s Bug Fix Goal: 10-20%',
    status: 'On Target',
    epics: [
      { name: 'Critical bugs', fte: '1.2', percentage: '57%', issues: '10', people: '3' },
      { name: 'Enhancement bugs', fte: '0.6', percentage: '29%', issues: '6', people: '2' },
      { name: 'Minor bugs', fte: '0.3', percentage: '14%', issues: '2', people: '1' }
    ]
  },
  'Security & Compliance': {
    title: 'Investment Allocation Breakout',
    subtitle: 'Security & Compliance',
    description: 'Detailed breakdown for Security & Compliance allocation',
    totalFTE: '1.5',
    effort: '10%',
    percentOfTotal: '20',
    issues: '8',
    people: '4',
    teamGoal: 'Team Scarlet\'s Security Goal: 5-15%',
    status: 'On Target',
    epics: [
      { name: 'Compliance audits', fte: '0.8', percentage: '53%', issues: '5', people: '2' },
      { name: 'Security patches', fte: '0.5', percentage: '33%', issues: '2', people: '1' },
      { name: 'Penetration testing', fte: '0.2', percentage: '14%', issues: '1', people: '1' }
    ]
  },
  'Infrastructure': {
    title: 'Investment Allocation Breakout',
    subtitle: 'Infrastructure',
    description: 'Detailed breakdown for Infrastructure allocation',
    totalFTE: '1.2',
    effort: '8%',
    percentOfTotal: '15',
    issues: '7',
    people: '3',
    teamGoal: 'Team Scarlet\'s Infrastructure Goal: 3-10%',
    status: 'On Target',
    epics: [
      { name: 'Cloud migration', fte: '0.7', percentage: '58%', issues: '4', people: '2' },
      { name: 'DevOps improvements', fte: '0.4', percentage: '33%', issues: '2', people: '1' },
      { name: 'Monitoring setup', fte: '0.1', percentage: '9%', issues: '1', people: '0' }
    ]
  }
};

// Mock database with different data for each filter combination
const mockData = {
  'Enterprise Platform-All Teams-All Roles-All Locations': {
    totalEngineers: { value: '4.0', change: '+23' },
    activeHours: { value: '116', change: '+15' },
    workCategories: { value: '5' },
    roadmapFocus: { value: '42%', status: 'On Target' },
    thresholds: {
      roadmap: { percentage: '45%', range: '25% - 60%', status: 'success' },
      technicalDebt: { percentage: '19%', range: '5% - 20%', status: 'warning' },
      bugFixes: { percentage: '18%', range: '8% - 15%', status: 'success' },
      security: { percentage: '10%', range: '5% - 15%', status: 'success' },
      infrastructure: { percentage: '8%', range: '3% - 10%', status: 'success' }
    },
    allocations: [
      { category: 'Roadmap', color: 'bg-indigo-600', fte: '1.8', hours: '32', trend: '+3%', allocation: '45%' },
      { category: 'Technical Debt', color: 'bg-purple-500', fte: '0.8', hours: '14', trend: '+8%', allocation: '19%' },
      { category: 'Bug Fixes', color: 'bg-amber-500', fte: '0.7', hours: '13', trend: '-2%', allocation: '18%' },
      { category: 'Security & Compliance', color: 'bg-teal-500', fte: '0.4', hours: '7', trend: '+7%', allocation: '10%' },
      { category: 'Infrastructure', color: 'bg-green-500', fte: '0.3', hours: '6', trend: '+3%', allocation: '8%' }
    ]
  },
  'Mobile App-All Teams-All Roles-All Locations': {
    totalEngineers: { value: '8.5', change: '+12' },
    activeHours: { value: '220', change: '+8' },
    workCategories: { value: '5' },
    roadmapFocus: { value: '55%', status: 'Excellent' },
    thresholds: {
      roadmap: { percentage: '55%', range: '25% - 60%', status: 'success' },
      technicalDebt: { percentage: '15%', range: '5% - 20%', status: 'success' },
      bugFixes: { percentage: '12%', range: '8% - 15%', status: 'success' },
      security: { percentage: '11%', range: '5% - 15%', status: 'success' },
      infrastructure: { percentage: '7%', range: '3% - 10%', status: 'success' }
    },
    allocations: [
      { category: 'Roadmap', color: 'bg-indigo-600', fte: '4.7', hours: '121', trend: '+5%', allocation: '55%' },
      { category: 'Technical Debt', color: 'bg-purple-500', fte: '1.3', hours: '33', trend: '-3%', allocation: '15%' },
      { category: 'Bug Fixes', color: 'bg-amber-500', fte: '1.0', hours: '26', trend: '-1%', allocation: '12%' },
      { category: 'Security & Compliance', color: 'bg-teal-500', fte: '0.9', hours: '24', trend: '+2%', allocation: '11%' },
      { category: 'Infrastructure', color: 'bg-green-500', fte: '0.6', hours: '16', trend: '+1%', allocation: '7%' }
    ]
  },
  'Cloud Migration-All Teams-All Roles-All Locations': {
    totalEngineers: { value: '12.3', change: '+18' },
    activeHours: { value: '312', change: '+22' },
    workCategories: { value: '5' },
    roadmapFocus: { value: '38%', status: 'Needs Attention' },
    thresholds: {
      roadmap: { percentage: '38%', range: '25% - 60%', status: 'success' },
      technicalDebt: { percentage: '22%', range: '5% - 20%', status: 'warning' },
      bugFixes: { percentage: '20%', range: '8% - 15%', status: 'warning' },
      security: { percentage: '13%', range: '5% - 15%', status: 'success' },
      infrastructure: { percentage: '7%', range: '3% - 10%', status: 'success' }
    },
    allocations: [
      { category: 'Roadmap', color: 'bg-indigo-600', fte: '4.7', hours: '119', trend: '+1%', allocation: '38%' },
      { category: 'Technical Debt', color: 'bg-purple-500', fte: '2.7', hours: '69', trend: '+12%', allocation: '22%' },
      { category: 'Bug Fixes', color: 'bg-amber-500', fte: '2.5', hours: '62', trend: '+8%', allocation: '20%' },
      { category: 'Security & Compliance', color: 'bg-teal-500', fte: '1.6', hours: '41', trend: '+4%', allocation: '13%' },
      { category: 'Infrastructure', color: 'bg-green-500', fte: '0.9', hours: '21', trend: '-2%', allocation: '7%' }
    ]
  },
  'Enterprise Platform-Frontend Team-All Roles-All Locations': {
    totalEngineers: { value: '2.2', change: '+15' },
    activeHours: { value: '65', change: '+10' },
    workCategories: { value: '5' },
    roadmapFocus: { value: '52%', status: 'On Target' },
    thresholds: {
      roadmap: { percentage: '52%', range: '25% - 60%', status: 'success' },
      technicalDebt: { percentage: '16%', range: '5% - 20%', status: 'success' },
      bugFixes: { percentage: '16%', range: '8% - 15%', status: 'warning' },
      security: { percentage: '9%', range: '5% - 15%', status: 'success' },
      infrastructure: { percentage: '7%', range: '3% - 10%', status: 'success' }
    },
    allocations: [
      { category: 'Roadmap', color: 'bg-indigo-600', fte: '1.1', hours: '34', trend: '+6%', allocation: '52%' },
      { category: 'Technical Debt', color: 'bg-purple-500', fte: '0.4', hours: '10', trend: '+5%', allocation: '16%' },
      { category: 'Bug Fixes', color: 'bg-amber-500', fte: '0.4', hours: '10', trend: '+3%', allocation: '16%' },
      { category: 'Security & Compliance', color: 'bg-teal-500', fte: '0.2', hours: '6', trend: '+2%', allocation: '9%' },
      { category: 'Infrastructure', color: 'bg-green-500', fte: '0.2', hours: '5', trend: '+1%', allocation: '7%' }
    ]
  }
};



function AllocationDetailModal({ allocation, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold">{allocation.title}</h1>
            <p className="text-indigo-200">{allocation.subtitle}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-white hover:bg-opacity-20 rounded transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-gray-600 mb-6">{allocation.description}</p>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="text-sm text-gray-600 mb-1">Total FTEs</div>
              <div className="text-3xl font-bold text-indigo-600">{allocation.totalFTE}</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <div className="text-sm text-gray-600 mb-1">Effort</div>
              <div className="text-3xl font-bold text-green-600">{allocation.effort}</div>
            </div>
            <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
              <div className="text-sm text-gray-600 mb-1">Of Total</div>
              <div className="text-3xl font-bold text-amber-600">{allocation.percentOfTotal}</div>
            </div>
          </div>

          {/* Details Row */}
          <div className="grid grid-cols-2 gap-6 mb-8 p-4 bg-gray-50 rounded-lg">
            <div>
              <div className="text-sm text-gray-600 mb-1">Issues</div>
              <div className="text-2xl font-bold text-gray-900">{allocation.issues}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">People</div>
              <div className="text-2xl font-bold text-gray-900">{allocation.people}</div>
            </div>
          </div>

          {/* Team Goal and Status */}
          <div className="mb-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-semibold text-gray-900">{allocation.teamGoal}</div>
                <div className="text-sm text-gray-600 mt-1">Current allocation tracking towards goal</div>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap ml-4 ${
                allocation.status === 'On Target' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
              }`}>
                {allocation.status}
              </span>
            </div>
          </div>

          {/* Epic Breakdown */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
              Epic Breakdown
            </h3>
            <p className="text-sm text-gray-600 mb-4">Effort allocation by epic</p>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-300">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Epics</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">FTEs</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">%</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">Issues</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">People</th>
                  </tr>
                </thead>
                <tbody>
                  {allocation.epics.map((epic, idx) => (
                    <tr key={idx} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 text-gray-900">{epic.name}</td>
                      <td className="text-center py-3 px-4 font-semibold text-gray-900">{epic.fte}</td>
                      <td className="text-center py-3 px-4">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">
                          {epic.percentage}
                        </span>
                      </td>
                      <td className="text-center py-3 px-4 text-gray-900">{epic.issues}</td>
                      <td className="text-center py-3 px-4 text-gray-900">{epic.people}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t p-6 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 border rounded-lg hover:bg-gray-50 font-medium"
          >
            Close
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium">
            Edit Allocation
          </button>
        </div>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active, subtitle }) {
  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded cursor-pointer ${active ? 'bg-indigo-700' : 'hover:bg-indigo-800'}`}>
      {icon}
      <div className="flex-1">
        <div className="text-sm">{label}</div>
        {subtitle && <div className="text-xs text-indigo-300">{subtitle}</div>}
      </div>
    </div>
  );
}

function MetricCard({ icon, value, label, suffix, badge, badgeColor = 'purple' }) {
  const badgeColors = {
    purple: 'bg-purple-100 text-purple-700',
    green: 'bg-green-100 text-green-700'
  };
  
  return (
    <div className="bg-white rounded-lg border p-4">
      <div className="flex items-start justify-between mb-2">
        <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
          {icon}
        </div>
        {badge && (
          <span className={`px-2 py-1 text-xs rounded ${badgeColors[badgeColor]}`}>
            {badge}
          </span>
        )}
      </div>
      <div className="text-2xl font-bold text-gray-900">
        {value} {suffix && <span className="text-sm text-gray-500 font-normal">{suffix}</span>}
      </div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}

function ThresholdCard({ category, percentage, trend, status }) {
  const statusColors = {
    success: 'bg-green-50 border-green-200',
    warning: 'bg-amber-50 border-amber-200'
  };
  
  return (
    <div className={`rounded-lg border p-3 ${statusColors[status]}`}>
      <div className="text-xs text-gray-600 mb-1">{category}</div>
      <div className="text-xl font-bold text-gray-900 mb-1">{percentage}</div>
      <div className="text-xs text-gray-500">{trend}</div>
    </div>
  );
}

function DonutChart({ allocations }) {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  
  // Color mapping
  const colorMap = {
    'bg-indigo-600': '#4F46E5',
    'bg-purple-500': '#9333EA',
    'bg-amber-500': '#F59E0B',
    'bg-teal-500': '#14B8A6',
    'bg-green-500': '#22C55E'
  };
  
  let cumulativePercent = 0;
  
  return (
    <svg width="200" height="200" viewBox="0 0 200 200">
      {allocations.map((allocation, idx) => {
        const percentage = parseFloat(allocation.allocation) / 100;
        const dashLength = circumference * percentage;
        const dashOffset = -cumulativePercent * circumference;
        
        const segment = (
          <circle
            key={idx}
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke={colorMap[allocation.color] || '#000'}
            strokeWidth="40"
            strokeDasharray={`${dashLength} ${circumference - dashLength}`}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 100 100)"
          />
        );
        
        cumulativePercent += percentage;
        return segment;
      })}
      <circle cx="100" cy="100" r="60" fill="white" />
    </svg>
  );
}

function Legend({ color, label }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-3 h-3 rounded ${color}`}></div>
      <span>{label}</span>
    </div>
  );
}

function AllocationRow({ category, color, fte, hours, trend, allocation, onView }) {
  const isPositive = trend.startsWith('+');
  
  return (
    <tr className="border-b hover:bg-gray-50">
      <td className="py-3">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded ${color}`}></div>
          <span>{category}</span>
        </div>
      </td>
      <td className="text-right">{fte}</td>
      <td className="text-right">{hours}</td>
      <td className="text-right">
        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs ${isPositive ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
          {trend}
        </span>
      </td>
      <td className="text-right">
        <div className="flex items-center justify-end gap-2">
          <div className="w-16 h-2 bg-gray-200 rounded overflow-hidden">
            <div className={`h-full ${color}`} style={{ width: allocation }}></div>
          </div>
          <span>{allocation}</span>
        </div>
      </td>
      <td className="text-right">
        <button 
          onClick={onView}
          className="text-purple-600 hover:text-purple-800 text-xs font-medium hover:underline"
        >
          View
        </button>
      </td>
    </tr>
  );
}

function StackedBarChart() {
  const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];
  
  return (
    <div className="flex items-end justify-between h-64 gap-2">
      {months.map((month, i) => (
        <div key={month} className="flex-1 flex flex-col items-center">
          <div className="w-full flex flex-col-reverse bg-gray-100 rounded" style={{ height: '240px' }}>
            <div className="bg-indigo-600" style={{ height: '35%' }}></div>
            <div className="bg-purple-500" style={{ height: '25%' }}></div>
            <div className="bg-amber-500" style={{ height: '20%' }}></div>
            <div className="bg-teal-500" style={{ height: '12%' }}></div>
            <div className="bg-green-500" style={{ height: '8%' }}></div>
          </div>
          <span className="text-xs text-gray-600 mt-2">{month}</span>
        </div>
      ))}
    </div>
  );
}

function InsightCard({ title, description, type, actionLabel }) {
  const typeColors = {
    success: 'bg-green-50 border-green-200',
    info: 'bg-blue-50 border-blue-200',
    warning: 'bg-amber-50 border-amber-200'
  };
  
  return (
    <div className={`rounded-lg border p-4 ${typeColors[type]}`}>
      <h4 className="font-semibold text-sm mb-1">{title}</h4>
      <p className="text-xs text-gray-600 mb-2">{description}</p>
      {actionLabel && (
        <button className="text-xs text-purple-600 hover:text-purple-800">{actionLabel}</button>
      )}
    </div>
  );
}

function RecommendationCard({ title, description, priority, action, actionLabel }) {
  const priorityColors = {
    High: 'bg-red-100 text-red-700',
    Medium: 'bg-amber-100 text-amber-700',
    Low: 'bg-blue-100 text-blue-700'
  };
  
  return (
    <div className="rounded-lg border p-4">
      <div className="flex items-start justify-between mb-2">
        <h4 className="font-semibold text-sm">{title}</h4>
        <span className={`px-2 py-0.5 text-xs rounded ${priorityColors[priority]}`}>
          {priority}
        </span>
      </div>
      <p className="text-xs text-gray-600 mb-2">{description}</p>
      <div className="text-xs">
        <span className="text-gray-700">Action:</span>{' '}
        <span className="text-gray-600">{action}</span>
      </div>
      {actionLabel && (
        <div className="mt-2">
          <span className="text-xs text-green-600">{actionLabel}</span>
        </div>
      )}
    </div>
  );
}

// ... (keep your existing allocationDetails)

// ... (keep your existing mockData)

// NEW: Team Assignment Mock Data matching the screenshot
const teamAssignmentData = {
  'Enterprise Platform-All Teams-All Roles-All Locations': {
    summary: {
      totalTeamMembers: '8',
      availableCapacity: '3',
      overAllocated: '2',
      avgAllocation: '95%'
    },
    assignments: [
      {
        id: 1,
        name: 'Arjun Sharma',
        initials: 'AS',
        role: 'Senior Engineer',
        department: 'Platform',
        skills: ['React', 'Node.js', '+1'],
        allocation: '100%',
        allocationColor: 'blue',
        projects: [
          { name: 'Enterprise Platfo...', allocation: '60%' },
          { name: 'API Gateway', allocation: '40%' }
        ],
        status: 'Fully Allocated',
        statusColor: 'blue'
      },
      {
        id: 2,
        name: 'Priya Patel',
        initials: 'PP',
        role: 'Full Stack Developer',
        department: 'Mobile',
        skills: ['React Native', 'TypeScript', '+1'],
        allocation: '80%',
        allocationColor: 'green',
        projects: [
          { name: 'Mobile Applicati...', allocation: '80%' }
        ],
        status: 'Available',
        statusColor: 'green'
      },
      {
        id: 3,
        name: 'Vikram Reddy',
        initials: 'VR',
        role: 'Backend Engineer',
        department: 'Analytics',
        skills: ['Python', 'PostgreSQL', '+1'],
        allocation: '120%',
        allocationColor: 'red',
        projects: [
          { name: 'Data Analytics', allocation: '70%' },
          { name: 'Enterprise Platfo...', allocation: '50%' }
        ],
        status: 'Over Allocated',
        statusColor: 'red'
      },
      {
        id: 4,
        name: 'Neha Kapoor',
        initials: 'NK',
        role: 'Frontend Developer',
        department: 'Frontend',
        skills: ['Vue.js', 'CSS', '+1'],
        allocation: '100%',
        allocationColor: 'blue',
        projects: [
          { name: 'Customer Portal', allocation: '100%' }
        ],
        status: 'Fully Allocated',
        statusColor: 'blue'
      },
      {
        id: 5,
        name: 'Rohan Verma',
        initials: 'RV',
        role: 'DevOps Engineer',
        department: 'DevOps',
        skills: ['Kubernetes', 'Terraform', '+1'],
        allocation: '60%',
        allocationColor: 'green',
        projects: [
          { name: 'Enterprise Platfo...', allocation: '30%' },
          { name: 'Mobile Applicati...', allocation: '30%' }
        ],
        status: 'Available',
        statusColor: 'green'
      }
    ]
  }
};

export default function ResourceAllocationDashboard() {
  const [selectedProject, setSelectedProject] = useState('Enterprise Platform');
  const [selectedTeam, setSelectedTeam] = useState('All Teams');
  const [selectedRole, setSelectedRole] = useState('All Roles');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [selectedAllocation, setSelectedAllocation] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('resource-allocation');
  const [selectedMember, setSelectedMember] = useState(null);
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  const [activeDashboard, setActiveDashboard] = useState('cto');
  
  // State for API data
  const [currentData, setCurrentData] = useState(null);
  const [currentTeamData, setCurrentTeamData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Fetch allocations data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch dashboard summary
        const summary = await apiService.getDashboardSummary({
          ...(selectedProject && selectedProject !== 'All Projects' && { projectId: selectedProject }),
          ...(selectedTeam && selectedTeam !== 'All Teams' && { teamId: selectedTeam })
        });
        
        // Fetch all allocations
        const allocations = await apiService.getAllocations({
          ...(selectedProject && selectedProject !== 'All Projects' && { projectId: selectedProject }),
          ...(selectedTeam && selectedTeam !== 'All Teams' && { teamId: selectedTeam })
        });

        // Transform API data to match UI structure
        if (summary.data && summary.data.allocations) {
          const data = {
            totalEngineers: { 
              value: (summary.data.totalEngineers || 0).toString(), 
              change: '+0' 
            },
            activeHours: { 
              value: Math.round(summary.data.totalHours || 0).toString(), 
              change: '+0' 
            },
            workCategories: { 
              value: (summary.data.allocations?.length || 0).toString() 
            },
            roadmapFocus: { 
              value: '45%', 
              status: 'On Target' 
            },
            thresholds: {
              roadmap: { percentage: '45%', range: '25% - 60%', status: 'success' },
              technicalDebt: { percentage: '19%', range: '5% - 20%', status: 'warning' },
              bugFixes: { percentage: '18%', range: '8% - 15%', status: 'success' },
              security: { percentage: '10%', range: '5% - 15%', status: 'success' },
              infrastructure: { percentage: '8%', range: '3% - 10%', status: 'success' }
            },
            allocations: summary.data.allocations.map(cat => ({
              category: cat.name,
              color: cat.color,
              fte: cat.fte.toString(),
              hours: Math.round(cat.hours).toString(),
              trend: '+0%',
              allocation: cat.percentage
            }))
          };
          setCurrentData(data);
        } else {
          setCurrentData(getDefaultData());
        }
        
        setLoading(false);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError(err.message);
        setCurrentData(getDefaultData());
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedProject, selectedTeam]);

  // Default data fallback
  const getDefaultData = () => ({
    totalEngineers: { value: '0', change: '+0' },
    activeHours: { value: '0', change: '+0' },
    workCategories: { value: '0' },
    roadmapFocus: { value: '0%', status: 'No Data' },
    thresholds: {
      roadmap: { percentage: '-%', range: 'N/A', status: 'success' },
      technicalDebt: { percentage: '-%', range: 'N/A', status: 'success' },
      bugFixes: { percentage: '-%', range: 'N/A', status: 'success' },
      security: { percentage: '-%', range: 'N/A', status: 'success' },
      infrastructure: { percentage: '-%', range: 'N/A', status: 'success' }
    },
    allocations: []
  });
  
  // Fallback for team data (keep mock data for now)
  const displayTeamData = currentTeamData || {
    summary: {
      totalTeamMembers: 12,
      availableCapacity: '85%',
      overAllocated: 2,
      avgAllocation: '78%'
    },
    assignments: []
  };

  // Ensure currentData has a value
  const displayData = currentData || getDefaultData();
  
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar - keep as is */}
      <div className="w-64 bg-gradient-to-b from-indigo-900 to-purple-900 text-white p-4 flex flex-col">
        <div className="flex items-center gap-3 mb-8 pb-4 border-b border-indigo-700">
          <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-lg">DevAlign</h1>
            <p className="text-xs text-indigo-300">by Deloitte AI</p>
          </div>
        </div>
        
        <nav className="flex-1 space-y-1">
          <div className="mb-4">
            <div className="flex items-center gap-2 px-3 py-2 rounded text-indigo-300 text-sm">
              <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">E</div>
              <span>Executive View</span>
            </div>
          </div>
          
          <NavItem icon={<BarChart3 className="w-4 h-4" />} label="CTO Dashboard" />
          <NavItem icon={<BarChart3 className="w-4 h-4" />} label="CIO Dashboard" />
          <NavItem icon={<BarChart3 className="w-4 h-4" />} label="CLO Dashboard" />
          <NavItem icon={<BarChart3 className="w-4 h-4" />} label="CFO Dashboard" />
          
          <div className="pt-4">
            <NavItem icon={<Briefcase className="w-4 h-4" />} label="Delivery & Projects" active />
            <div className="ml-8 mt-2 space-y-1 text-sm">
              <div className="px-3 py-1.5 text-indigo-300 hover:text-white cursor-pointer">Project Health</div>
              <div className="px-3 py-1.5 text-indigo-300 hover:text-white cursor-pointer">Delivery Epoch</div>
              <div className="px-3 py-1.5 text-indigo-300 hover:text-white cursor-pointer">Sprints</div>
              <div className="px-3 py-1.5 text-indigo-300 hover:text-white cursor-pointer">Epic Distribution</div>
              <div className="px-3 py-1.5 text-indigo-300 hover:text-white cursor-pointer">Project Productivity</div>
            </div>
          </div>
          
          <div className="pt-4">
            <NavItem icon={<div className="w-4 h-4 bg-teal-400 rounded-full" />} label="Engineering Metrics" subtitle="Compare & Rollback" />
          </div>
          
          <div className="pt-4 space-y-1">
            <NavItem icon={<Bell className="w-4 h-4" />} label="Help & Tutorials" />
            <NavItem icon={<Settings className="w-4 h-4" />} label="Settings" />
            <NavItem icon={<Users className="w-4 h-4" />} label="User" />
            <NavItem icon={<FileText className="w-4 h-4" />} label="Logout" />
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded">
              <Menu className="w-5 h-5" />
            </button>
            <button className="text-sm text-gray-600 hover:text-gray-900">← Back</button>
          </div>
          <div className="flex items-center gap-4">
            <button className="px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded">Report Builder</button>
            <Bell className="w-5 h-5 text-gray-600 cursor-pointer" />
            <Settings className="w-5 h-5 text-gray-600 cursor-pointer" />
          </div>
        </div>

        {/* Page Title & Actions */}
        <div className="px-6 py-4 bg-gradient-to-r from-purple-50 to-indigo-50">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-gray-700">Track engineering resources across work categories</h2>
          </div>
          
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="w-4 h-4" />
              <span>Jul 01, 2024 - Feb 28, 2025</span>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-4 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 flex items-center gap-2">
                <span>Single Project</span>
              </button>
              <button className="px-4 py-2 bg-white border text-sm rounded-lg hover:bg-gray-50">All Projects</button>
              <button className="px-4 py-2 bg-white border text-sm rounded-lg hover:bg-gray-50">Definitions</button>
              <button className="px-4 py-2 bg-white border text-sm rounded-lg hover:bg-gray-50">Export PDF</button>
              <button className="px-4 py-2 bg-white border text-sm rounded-lg hover:bg-gray-50">Compare</button>
              <button className="px-4 py-2 bg-white border text-sm rounded-lg hover:bg-gray-50">Save View</button>
            </div>
          </div>
          
          {/* UPDATED: Tab Navigation */}
          <div className="flex gap-4 text-sm">
            <button 
              onClick={() => setActiveTab('resource-allocation')}
              className={`px-4 py-2 ${
                activeTab === 'resource-allocation' 
                  ? 'bg-white border-b-2 border-purple-600 text-purple-600 font-medium' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Resource Allocation
            </button>
            <button 
              onClick={() => setActiveTab('team-assignments')}
              className={`px-4 py-2 ${
                activeTab === 'team-assignments' 
                  ? 'bg-white border-b-2 border-purple-600 text-purple-600 font-medium' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Team Assignments
            </button>
            <button 
              onClick={() => setActiveTab('formulas')}
              className={`px-4 py-2 ${
                activeTab === 'formulas' 
                  ? 'bg-white border-b-2 border-purple-600 text-purple-600 font-medium' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Formulas & Examples
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="px-6 py-4 bg-white border-b flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Project:</span>
            <select className="px-3 py-1.5 border rounded" value={selectedProject} onChange={(e) => setSelectedProject(e.target.value)}>
              <option>Enterprise Platform</option>
              <option>Mobile App</option>
              <option>Cloud Migration</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600">View:</span>
            <button className="px-3 py-1.5 bg-purple-600 text-white rounded">FTE</button>
            <span className="text-gray-400">% of Effort</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Team:</span>
            <select className="px-3 py-1.5 border rounded" value={selectedTeam} onChange={(e) => setSelectedTeam(e.target.value)}>
              <option>All Teams</option>
              <option>Frontend Team</option>
              <option>Backend Team</option>
              <option>DevOps Team</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Role:</span>
            <select className="px-3 py-1.5 border rounded" value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
              <option>All Roles</option>
              <option>Senior Engineer</option>
              <option>Mid-level Engineer</option>
              <option>Junior Engineer</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Location:</span>
            <select className="px-3 py-1.5 border rounded" value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)}>
              <option>All Locations</option>
              <option>New York</option>
              <option>San Francisco</option>
              <option>Remote</option>
            </select>
          </div>
        </div>

        {/* CONDITIONAL CONTENT BASED ON ACTIVE TAB */}
        {activeTab === 'resource-allocation' && (
          <ResourceAllocationContent 
            currentData={displayData}
            setSelectedAllocation={setSelectedAllocation}
            setIsModalOpen={setIsModalOpen}
          />
        )}

        {activeTab === 'team-assignments' && (
          <TeamAssignmentsContent 
            teamData={displayTeamData}
            setSelectedMember={setSelectedMember}
            setIsMemberModalOpen={setIsMemberModalOpen}
          />
        )}

        {activeTab === 'formulas' && (
          <FormulasContent />
        )}
      </div>

      {/* Modals */}
      {isModalOpen && selectedAllocation && (
        <AllocationDetailModal 
          allocation={selectedAllocation} 
          onClose={() => setIsModalOpen(false)}
        />
      )}

      {isMemberModalOpen && selectedMember && (
        <TeamMemberDetailModal 
          member={selectedMember} 
          onClose={() => setIsMemberModalOpen(false)}
        />
      )}
    </div>
  );
}

// NEW: Resource Allocation Content Component (your existing content)
function ResourceAllocationContent({ currentData, setSelectedAllocation, setIsModalOpen }) {
  return (
    <div className="px-6 py-6">
      <div className="grid grid-cols-4 gap-4 mb-6">
        <MetricCard 
          icon={<Users className="w-5 h-5 text-purple-600" />} 
          value={currentData.totalEngineers.value} 
          label="Total Engineers" 
          suffix="FTE" 
          badge={currentData.totalEngineers.change} 
        />
        <MetricCard 
          icon={<Clock className="w-5 h-5 text-purple-600" />} 
          value={currentData.activeHours.value} 
          label="Active Hours" 
          badge={currentData.activeHours.change} 
        />
        <MetricCard 
          icon={<Briefcase className="w-5 h-5 text-purple-600" />} 
          value={currentData.workCategories.value} 
          label="Work Categories" 
        />
        <MetricCard 
          icon={<TrendingUp className="w-5 h-5 text-green-600" />} 
          value={currentData.roadmapFocus.value} 
          label="Roadmap Focus" 
          badge={currentData.roadmapFocus.status} 
          badgeColor="green" 
        />
      </div>

      {/* Real-Time Threshold Alerts */}
      <div className="bg-white rounded-lg border p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold">Real-Time Threshold Alerts</h3>
              <p className="text-sm text-gray-500">All allocations within defined thresholds</p>
            </div>
          </div>
          <button className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50">Configure</button>
        </div>
        
        <div className="grid grid-cols-5 gap-3">
          <ThresholdCard 
            category="Roadmap" 
            percentage={currentData.thresholds.roadmap.percentage} 
            trend={currentData.thresholds.roadmap.range} 
            status={currentData.thresholds.roadmap.status} 
          />
          <ThresholdCard 
            category="Technical Debt" 
            percentage={currentData.thresholds.technicalDebt.percentage} 
            trend={currentData.thresholds.technicalDebt.range} 
            status={currentData.thresholds.technicalDebt.status} 
          />
          <ThresholdCard 
            category="Bug Fixes" 
            percentage={currentData.thresholds.bugFixes.percentage} 
            trend={currentData.thresholds.bugFixes.range} 
            status={currentData.thresholds.bugFixes.status} 
          />
          <ThresholdCard 
            category="Security & Compliance" 
            percentage={currentData.thresholds.security.percentage} 
            trend={currentData.thresholds.security.range} 
            status={currentData.thresholds.security.status} 
          />
          <ThresholdCard 
            category="Infrastructure" 
            percentage={currentData.thresholds.infrastructure.percentage} 
            trend={currentData.thresholds.infrastructure.range} 
            status={currentData.thresholds.infrastructure.status} 
          />
        </div>
        
        <div className="mt-4 text-center">
          <button className="inline-flex items-center justify-center w-8 h-8 bg-green-100 text-green-600 rounded-full">
            ✓
          </button>
          <p className="text-sm text-gray-600 mt-2">All Clear</p>
          <p className="text-xs text-gray-400">All allocation percentages are within configured thresholds</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Allocation Distribution */}
        <div className="bg-white rounded-lg border p-6">
          <div className="flex items-center gap-2 mb-4">
            <PieChart className="w-5 h-5 text-gray-600" />
            <div>
              <h3 className="font-semibold">Allocation Distribution</h3>
              <p className="text-sm text-gray-500">Visual breakdown by category</p>
            </div>
          </div>
          <div className="flex items-center justify-center py-8">
            <DonutChart allocations={currentData.allocations} />
          </div>
          <div className="flex flex-wrap gap-3 justify-center text-xs mt-4">
            <Legend color="bg-indigo-600" label="Roadmap" />
            <Legend color="bg-purple-500" label="Technical Debt" />
            <Legend color="bg-amber-500" label="Bug Fixes" />
            <Legend color="bg-teal-500" label="Security & Compliance" />
            <Legend color="bg-green-500" label="Infrastructure" />
          </div>
        </div>

        {/* Engineering Work Allocation */}
        <div className="bg-white rounded-lg border p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Engineering Work Allocation</h3>
              <p className="text-sm text-gray-500">Full-time Engineers (FTE) by category</p>
            </div>
            <span className="text-sm text-gray-500">Feb 2025</span>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 font-medium text-gray-600">Category</th>
                <th className="text-right py-2 font-medium text-gray-600">FTE</th>
                <th className="text-right py-2 font-medium text-gray-600">Hours</th>
                <th className="text-right py-2 font-medium text-gray-600">Trend</th>
                <th className="text-right py-2 font-medium text-gray-600">Allocation</th>
                <th className="text-right py-2 font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentData.allocations.map((allocation, idx) => (
                <AllocationRow 
                  key={idx} 
                  {...allocation} 
                  onView={() => {
                    setSelectedAllocation(allocationDetails[allocation.category]);
                    setIsModalOpen(true);
                  }}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Allocation Trends */}
      <div className="bg-white rounded-lg border p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-5 h-5 text-gray-600" />
          <div>
            <h3 className="font-semibold">Allocation Trends</h3>
            <p className="text-sm text-gray-500">Monthly allocation distribution over time (7/1/2024 - 2/28/2025)</p>
          </div>
        </div>
        <StackedBarChart />
      </div>

      {/* Key Insights & Recommendations */}
      <div className="grid grid-cols-2 gap-6">
        {/* Key Insights */}
        <div className="bg-white rounded-lg border p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 bg-purple-100 rounded flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-purple-600" />
            </div>
            <h3 className="font-semibold">Key Insights</h3>
          </div>
          <div className="space-y-3">
            <InsightCard 
              title="Roadmap Focus Increasing" 
              description="Roadmap allocation has improved from 35% to 45% over 6 months, indicating improved strategic alignment."
              type="success"
            />
            <InsightCard 
              title="Technical Debt Reduction" 
              description="Tech debt allocation reduced from 28% to 19%, showing successful debt paydown efforts."
              type="info"
            />
            <InsightCard 
              title="Bug Fix Rate Stabilizing" 
              description="Bug fixes have plateaued at 18-19%, consider investing in quality automation."
              type="warning"
              actionLabel="Update Trend"
            />
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-white rounded-lg border p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 bg-purple-100 rounded flex items-center justify-center">
              <FileText className="w-4 h-4 text-purple-600" />
            </div>
            <h3 className="font-semibold">Recommendations</h3>
          </div>
          <div className="space-y-3">
            <RecommendationCard 
              title="Increase Roadmap to 50%" 
              description="Based on industry benchmarks, aim for 50% roadmap allocation by Q2 2025."
              priority="High"
              action="Approve: +15% future velocity"
            />
            <RecommendationCard 
              title="Automate Bug Prevention" 
              description="Implement automation testing to reduce bug allocation before Feb 2025."
              priority="Medium"
              action="Expected: -3% bug allocation"
            />
            <RecommendationCard 
              title="Consolidate Security Work" 
              description="Security allocation is healthy at 10%, consider integration with DevOps."
              priority="Low"
              action="Merge security checkpoints with deployment pipeline"
              actionLabel="Approved: Increased efficiency"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// NEW: Team Assignments Content Component (matches your screenshot)
function TeamAssignmentsContent({ teamData, setSelectedMember, setIsMemberModalOpen }) {
  return (
    <div className="px-6 py-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900">{teamData.summary.totalTeamMembers}</div>
          <div className="text-sm text-gray-600">Total Team Members</div>
        </div>

        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900">{teamData.summary.availableCapacity}</div>
          <div className="text-sm text-gray-600">Available Capacity</div>
        </div>

        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900">{teamData.summary.overAllocated}</div>
          <div className="text-sm text-gray-600">Over-allocated</div>
        </div>

        <div className="bg-white rounded-lg border p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900">{teamData.summary.avgAllocation}</div>
          <div className="text-sm text-gray-600">Avg. Allocation</div>
        </div>
      </div>

      {/* Team Member Assignments Table */}
      <div className="bg-white rounded-lg border overflow-hidden">
        <div className="p-6 border-b">
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-purple-600" />
            <h3 className="font-semibold text-lg">Team Member Assignments Across Projects</h3>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Team Member</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Department</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Skills</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Allocation</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Project Assignments</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {teamData.assignments.map((member) => (
                <TeamAssignmentRow 
                  key={member.id} 
                  member={member}
                  onClick={() => {
                    setSelectedMember(member);
                    setIsMemberModalOpen(true);
                  }}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// NEW: Team Assignment Row Component
function TeamAssignmentRow({ member, onClick }) {
  const allocationColors = {
    'blue': 'bg-blue-500',
    'green': 'bg-green-500',
    'red': 'bg-red-500'
  };

  const statusColors = {
    'blue': 'bg-blue-50 text-blue-700',
    'green': 'bg-green-50 text-green-700',
    'red': 'bg-red-50 text-red-700'
  };

  return (
    <tr className="border-b hover:bg-gray-50 cursor-pointer" onClick={onClick}>
      <td className="py-4 px-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-700 font-semibold text-sm">
            {member.initials}
          </div>
          <div>
            <div className="font-medium text-gray-900">{member.name}</div>
            <div className="text-xs text-gray-500">{member.role}</div>
          </div>
        </div>
      </td>
      <td className="py-4 px-4 text-gray-700">{member.department}</td>
      <td className="py-4 px-4">
        <div className="flex flex-wrap gap-1">
          {member.skills.map((skill, idx) => (
            <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
              {skill}
            </span>
          ))}
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="flex flex-col items-center gap-1">
          <span className={`font-bold text-sm ${
            member.allocationColor === 'blue' ? 'text-blue-600' :
            member.allocationColor === 'green' ? 'text-green-600' :
            'text-red-600'
          }`}>
            {member.allocation}
          </span>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className={`h-full ${allocationColors[member.allocationColor]}`}
              style={{ width: member.allocation }}
            ></div>
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="space-y-1">
          {member.projects.map((project, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs">
              <span className="w-2 h-2 bg-purple-600 rounded-full"></span>
              <span className="text-gray-700">{project.name}</span>
              <span className="text-gray-500">{project.allocation}</span>
            </div>
          ))}
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="flex justify-center">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${statusColors[member.statusColor]}`}>
            {member.statusColor === 'blue' && <CheckCircle className="w-3 h-3" />}
            {member.statusColor === 'green' && <CheckCircle className="w-3 h-3" />}
            {member.statusColor === 'red' && <AlertCircle className="w-3 h-3" />}
            {member.status}
          </span>
        </div>
      </td>
    </tr>
  );
}

// NEW: Team Member Detail Modal
function TeamMemberDetailModal({ member, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6 flex justify-between items-start">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-white font-bold text-2xl">
              {member.initials}
            </div>
            <div>
              <h1 className="text-2xl font-bold">{member.name}</h1>
              <p className="text-purple-200">{member.role}</p>
              <p className="text-sm text-purple-200 mt-1">{member.department} Department</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-white hover:bg-opacity-20 rounded transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Quick Info */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="text-sm text-gray-600 mb-1">Department</div>
              <div className="text-lg font-bold text-blue-600">{member.department}</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
              <div className="text-sm text-gray-600 mb-1">Allocation</div>
              <div className="text-lg font-bold text-purple-600">{member.allocation}</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <div className="text-sm text-gray-600 mb-1">Status</div>
              <div className="text-lg font-bold text-green-600">{member.status}</div>
            </div>
          </div>

          {/* Project Assignments */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-purple-600" />
              Project Assignments
            </h3>
            <div className="space-y-3">
              {member.projects.map((project, idx) => (
                <div key={idx} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{project.name}</h4>
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full font-bold">
                      {project.allocation}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-purple-600" 
                      style={{ width: project.allocation }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-purple-600" />
              Skills & Expertise
            </h3>
            <div className="flex flex-wrap gap-2">
              {member.skills.map((skill, idx) => (
                <span key={idx} className="px-4 py-2 bg-purple-50 text-purple-700 rounded-lg font-medium border border-purple-200">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t p-6 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 border rounded-lg hover:bg-gray-50 font-medium"
          >
            Close
          </button>
          <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium">
            Edit Assignment
          </button>
        </div>
      </div>
    </div>
  );
}

// NEW: Formulas Content
function FormulasContent() {
  return (
    <div className="px-6 py-6">
      <div className="bg-white rounded-lg border p-8">
        <h2 className="text-2xl font-bold mb-4">Formulas & Examples</h2>
        <div className="space-y-6">
          <div className="border-l-4 border-purple-600 pl-4">
            <h3 className="font-semibold text-lg mb-2">FTE Calculation</h3>
            <p className="text-gray-700 mb-2">
              FTE (Full-Time Equivalent) = (Hours Allocated) / (Standard Hours per Period)
            </p>
            <div className="bg-gray-50 p-4 rounded font-mono text-sm">
              FTE = 80 hours / 160 hours = 0.5 FTE
            </div>
          </div>

          <div className="border-l-4 border-indigo-600 pl-4">
            <h3 className="font-semibold text-lg mb-2">Utilization Rate</h3>
            <p className="text-gray-700 mb-2">
              Utilization = (Total Allocated Hours / Total Available Hours) × 100%
            </p>
            <div className="bg-gray-50 p-4 rounded font-mono text-sm">
              Utilization = 144 hours / 160 hours × 100% = 90%
            </div>
          </div>

          <div className="border-l-4 border-teal-600 pl-4">
            <h3 className="font-semibold text-lg mb-2">Allocation Percentage</h3>
            <p className="text-gray-700 mb-2">
              Category Allocation % = (Category Hours / Total Project Hours) × 100%
            </p>
            <div className="bg-gray-50 p-4 rounded font-mono text-sm">
              Roadmap % = 72 hours / 160 hours × 100% = 45%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Keep all your existing component functions from the original code:
// - AllocationDetailModal
// - NavItem
// - MetricCard
// - ThresholdCard
// - DonutChart
// - Legend
// - AllocationRow
// - StackedBarChart
// - InsightCard
// - RecommendationCard

// (Copy all the remaining functions from your original code here)z