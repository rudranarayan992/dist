import React, { useState } from 'react';
import { ArrowLeft, User, Shield, Key, CreditCard, Smartphone, Globe, Eye, Settings, HelpCircle, ChevronRight, Camera } from 'lucide-react';

interface GoogleAccountProps {
  onBack: () => void;
}

const GoogleAccount: React.FC<GoogleAccountProps> = ({ onBack }) => {
  const [activeSection, setActiveSection] = useState('home');

  const accountSections = [
    {
      id: 'personal-info',
      title: 'Personal info',
      description: 'Info about you and your preferences across Google services',
      icon: User,
      color: 'bg-blue-500',
    },
    {
      id: 'data-privacy',
      title: 'Data & privacy',
      description: 'Settings for how your data is used across Google services',
      icon: Shield,
      color: 'bg-green-500',
    },
    {
      id: 'security',
      title: 'Security',
      description: 'Settings and recommendations to help keep your account secure',
      icon: Key,
      color: 'bg-yellow-500',
    },
    {
      id: 'payments',
      title: 'Payments & subscriptions',
      description: 'Manage your payment methods and subscriptions',
      icon: CreditCard,
      color: 'bg-purple-500',
    },
  ];

  const quickActions = [
    { title: 'Add recovery phone', icon: Smartphone, description: 'Help secure your account' },
    { title: 'Review security settings', icon: Shield, description: 'Keep your account safe' },
    { title: 'Manage your data', icon: Globe, description: 'Control your privacy' },
    { title: 'Update profile photo', icon: Camera, description: 'Change how you appear' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8">
                <svg viewBox="0 0 24 24" className="w-full h-full">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </div>
              <h1 className="text-xl font-normal text-gray-700">Google Account</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Profile Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-6">
            <div className="relative">
              <img 
                src="https://lh3.googleusercontent.com/a-/ALV-UjXIrhJifcXPEY7mfFj2rjGp5CHhzmzaLl07PQUjewNhGLeF1enTWQ"
                alt="Profile"
                className="w-20 h-20 rounded-full border-2 border-gray-200"
              />
              <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-white rounded-full border-2 border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                <Camera size={14} className="text-gray-600" />
              </button>
            </div>
            <div>
              <h2 className="text-2xl font-normal text-gray-900 mb-1">Hi, Vinoj George!</h2>
              <p className="text-gray-600 mb-2">vinojkgeorge@gmail.com</p>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Manage your Google Account
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Quick actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quickActions.map((action, index) => (
              <button
                key={index}
                className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors text-left"
              >
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                  <action.icon size={20} className="text-gray-600" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">{action.title}</div>
                  <div className="text-sm text-gray-600">{action.description}</div>
                </div>
                <ChevronRight size={16} className="text-gray-400 ml-auto" />
              </button>
            ))}
          </div>
        </div>

        {/* Account Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {accountSections.map((section) => (
            <div
              key={section.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setActiveSection(section.id)}
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 ${section.color} rounded-lg flex items-center justify-center`}>
                  <section.icon size={24} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">{section.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{section.description}</p>
                </div>
                <ChevronRight size={20} className="text-gray-400" />
              </div>
            </div>
          ))}
        </div>

        {/* Storage Usage */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Storage</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              Manage storage
            </button>
          </div>
          <div className="mb-3">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>0.6 GB of 15 GB used</span>
              <span>4%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '4%' }}></div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-gray-600">Gmail: 0.2 GB</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-gray-600">Drive: 0.3 GB</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-gray-600">Photos: 0.1 GB</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex flex-wrap gap-6 text-sm text-gray-600">
            <button className="hover:text-gray-800">Privacy Policy</button>
            <button className="hover:text-gray-800">Terms of Service</button>
            <button className="hover:text-gray-800">Help</button>
            <button className="hover:text-gray-800">About Google</button>
          </div>
          <div className="mt-4 text-xs text-gray-500">
            © 2024 Google LLC
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoogleAccount;