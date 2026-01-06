import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { LogOut, Settings, User, Menu, X, ChevronDown, Mail, Building2, Phone, Shield, Lock, Bell } from 'lucide-react';
import { toast } from 'sonner';
import bedrockLogo from 'figma:asset/4faa6e5f5fd49e46f84922372032068816e73331.png';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [userSettings, setUserSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    twoFactorAuth: true,
    loginAlerts: true
  });

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSettings = () => {
    setShowProfileMenu(false);
    setShowSettingsModal(true);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Settings updated successfully!');
    setShowSettingsModal(false);
  };

  return (
    <>
    <header className="bg-[#0B1C2D] shadow-sm border-b border-[rgba(255,255,255,0.1)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={bedrockLogo} alt="Bedrock Bank" className="w-10 h-10 rounded-sm" />
            <div>
              <h1 className="text-white" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 700 }}>Bedrock Bank</h1>
              <p className="text-gray-400 capitalize text-sm" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>{user?.role} Portal</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 px-4 py-2 bg-[#1A2F45] rounded-sm hover:bg-[#2D4156] transition-colors"
              >
                <User className="w-5 h-5 text-gray-300" />
                <div className="text-left">
                  <p className="text-white" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>{user?.fullName}</p>
                  {user?.accountNumber && (
                    <p className="text-gray-400 text-sm" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>{user.accountNumber}</p>
                  )}
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>

              {/* Profile Dropdown */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-16 h-16 bg-[#F5F5F0] rounded-full flex items-center justify-center">
                        <User className="w-8 h-8 text-[#0B1C2D]" />
                      </div>
                      <div>
                        <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>{user?.fullName}</p>
                        <p className="text-[#5A5A5A] capitalize" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>{user?.role}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      {user?.email && (
                        <div className="flex items-center gap-2 text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                          <Mail className="w-4 h-4" />
                          <span>{user.email}</span>
                        </div>
                      )}
                      {user?.accountNumber && (
                        <div className="flex items-center gap-2 text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                          <Building2 className="w-4 h-4" />
                          <span>Account: {user.accountNumber}</span>
                        </div>
                      )}
                      {user?.phone && (
                        <div className="flex items-center gap-2 text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
                          <Phone className="w-4 h-4" />
                          <span>{user.phone}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-2">
                    <button 
                      onClick={handleSettings}
                      className="w-full flex items-center gap-2 px-4 py-2 text-[#1E1E1E] hover:bg-[#F5F5F0] rounded-md transition-colors text-left"
                      style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                    >
                      <Settings className="w-4 h-4" />
                      Account Settings
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-[#8B0000] hover:bg-red-50 rounded-md transition-colors text-left"
                      style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>

    {/* Settings Modal */}
    {showSettingsModal && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-md p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-lg border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Account Settings</h3>
            <button
              onClick={() => setShowSettingsModal(false)}
              className="text-[#5A5A5A] hover:text-[#1E1E1E]"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSaveSettings}>
            {/* Profile Information */}
            <div className="border border-gray-200 rounded-md p-6 mb-6 bg-[#FAF9F6]">
              <h4 className="text-[#1E1E1E] mb-4 flex items-center gap-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 600 }}>
                <User className="w-5 h-5" />
                Profile Information
              </h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Full Name</label>
                  <input
                    type="text"
                    defaultValue={user?.fullName}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                  />
                </div>
                <div>
                  <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Email Address</label>
                  <input
                    type="email"
                    defaultValue={user?.email}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                  />
                </div>
                <div>
                  <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Phone Number</label>
                  <input
                    type="tel"
                    defaultValue={user?.phone}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                  />
                </div>
              </div>
            </div>

            {/* Security Settings */}
            <div className="border border-gray-200 rounded-md p-6 mb-6 bg-[#FAF9F6]">
              <h4 className="text-[#1E1E1E] mb-4 flex items-center gap-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 600 }}>
                <Shield className="w-5 h-5" />
                Security Settings
              </h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Current Password</label>
                  <input
                    type="password"
                    placeholder="Enter current password"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                  />
                </div>
                <div>
                  <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>New Password</label>
                  <input
                    type="password"
                    placeholder="Enter new password"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                  />
                </div>
                <div>
                  <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Confirm New Password</label>
                  <input
                    type="password"
                    placeholder="Confirm new password"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                  />
                </div>

                <div className="flex items-center justify-between py-3 border-t border-gray-200 mt-4">
                  <div className="flex items-center gap-3">
                    <Lock className="w-5 h-5 text-[#5A5A5A]" />
                    <div>
                      <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Two-Factor Authentication</p>
                      <p className="text-[#5A5A5A] text-sm" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Add an extra layer of security</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={userSettings.twoFactorAuth}
                      onChange={(e) => setUserSettings({ ...userSettings, twoFactorAuth: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#C9A44C]/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#C9A44C]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-[#5A5A5A]" />
                    <div>
                      <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Login Alerts</p>
                      <p className="text-[#5A5A5A] text-sm" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Get notified of new logins</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={userSettings.loginAlerts}
                      onChange={(e) => setUserSettings({ ...userSettings, loginAlerts: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#C9A44C]/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#C9A44C]"></div>
                  </label>
                </div>
              </div>
            </div>

            {/* Notification Preferences */}
            <div className="border border-gray-200 rounded-md p-6 mb-6 bg-[#FAF9F6]">
              <h4 className="text-[#1E1E1E] mb-4 flex items-center gap-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 600 }}>
                <Bell className="w-5 h-5" />
                Notification Preferences
              </h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Email Notifications</p>
                    <p className="text-[#5A5A5A] text-sm" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Receive updates via email</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={userSettings.emailNotifications}
                      onChange={(e) => setUserSettings({ ...userSettings, emailNotifications: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#C9A44C]/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#C9A44C]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>SMS Notifications</p>
                    <p className="text-[#5A5A5A] text-sm" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Receive updates via SMS</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={userSettings.smsNotifications}
                      onChange={(e) => setUserSettings({ ...userSettings, smsNotifications: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#C9A44C]/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#C9A44C]"></div>
                  </label>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-[#C9A44C] text-[#0B1C2D] py-3 rounded-md hover:bg-[#B8944A] transition-colors"
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setShowSettingsModal(false)}
                className="flex-1 bg-[#E8E8E3] text-[#1E1E1E] py-3 rounded-md hover:bg-[#D4D4D0] transition-colors"
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    )}
    </>
  );
}