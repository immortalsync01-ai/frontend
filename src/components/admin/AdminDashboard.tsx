import { useState, useEffect } from 'react';
import Header from '../common/Header';
import { mockAdminService } from '../../services/mockApi';
import { 
  Users, DollarSign, CreditCard, Building2, 
  TrendingUp, AlertTriangle, Activity, Settings, Plus, X 
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner@2.0.3';

type TabType = 'overview' | 'branches' | 'audit' | 'settings';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [stats, setStats] = useState<any>(null);
  const [branches, setBranches] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showAddBranchModal, setShowAddBranchModal] = useState(false);
  const [showEditBranchModal, setShowEditBranchModal] = useState(false);
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<any>(null);

  const [systemSettings, setSystemSettings] = useState({
    minBalance: '1000',
    savingsInterest: '4.5',
    dailyTransferLimit: '50000',
    sessionTimeout: '30'
  });

  const [newBranch, setNewBranch] = useState({
    name: '',
    code: '',
    address: '',
    manager: '',
    staff: ''
  });

  const [editBranch, setEditBranch] = useState({
    id: '',
    name: '',
    code: '',
    address: '',
    manager: '',
    staff: ''
  });

  // Mock staff data
  const mockStaffData: any = {
    branch_1: [
      { id: 'staff_1', name: 'Sarah Johnson', role: 'Senior Cashier', email: 'sarah.j@bedrockbank.com', phone: '+1-555-0101' },
      { id: 'staff_2', name: 'Michael Chen', role: 'Loan Officer', email: 'michael.c@bedrockbank.com', phone: '+1-555-0102' },
      { id: 'staff_3', name: 'Emily Davis', role: 'Customer Service', email: 'emily.d@bedrockbank.com', phone: '+1-555-0103' },
      { id: 'staff_4', name: 'David Williams', role: 'Account Manager', email: 'david.w@bedrockbank.com', phone: '+1-555-0104' }
    ],
    branch_2: [
      { id: 'staff_5', name: 'Lisa Anderson', role: 'Branch Cashier', email: 'lisa.a@bedrockbank.com', phone: '+1-555-0105' },
      { id: 'staff_6', name: 'James Brown', role: 'Security Officer', email: 'james.b@bedrockbank.com', phone: '+1-555-0106' },
      { id: 'staff_7', name: 'Maria Garcia', role: 'Customer Service', email: 'maria.g@bedrockbank.com', phone: '+1-555-0107' }
    ]
  };

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [statsData, branchesData, logsData] = await Promise.all([
        mockAdminService.getSystemStats(),
        mockAdminService.getBranches(),
        mockAdminService.getAuditLogs()
      ]);
      setStats(statsData);
      setBranches(branchesData);
      setAuditLogs(logsData);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  // Mock chart data
  const transactionData = [
    { month: 'Jan', amount: 45000 },
    { month: 'Feb', amount: 52000 },
    { month: 'Mar', amount: 48000 },
    { month: 'Apr', amount: 61000 },
    { month: 'May', amount: 55000 },
    { month: 'Jun', amount: 67000 }
  ];

  const customerGrowthData = [
    { month: 'Jan', customers: 10500 },
    { month: 'Feb', customers: 10800 },
    { month: 'Mar', customers: 11200 },
    { month: 'Apr', customers: 11600 },
    { month: 'May', customers: 12000 },
    { month: 'Jun', customers: 12458 }
  ];

  const handleAddBranch = (e: React.FormEvent) => {
    e.preventDefault();
    
    const branch = {
      id: `branch_${Date.now()}`,
      name: newBranch.name,
      code: newBranch.code,
      address: newBranch.address,
      manager: newBranch.manager,
      staff: parseInt(newBranch.staff),
      status: 'Active'
    };
    
    setBranches([...branches, branch]);
    setShowAddBranchModal(false);
    setNewBranch({
      name: '',
      code: '',
      address: '',
      manager: '',
      staff: ''
    });
    
    toast.success('Branch added successfully!');
  };

  const handleEditBranch = (e: React.FormEvent) => {
    e.preventDefault();
    
    const updatedBranches = branches.map(branch => {
      if (branch.id === editBranch.id) {
        return {
          ...branch,
          name: editBranch.name,
          code: editBranch.code,
          address: editBranch.address,
          manager: editBranch.manager,
          staff: parseInt(editBranch.staff)
        };
      }
      return branch;
    });
    
    setBranches(updatedBranches);
    setShowEditBranchModal(false);
    setEditBranch({
      id: '',
      name: '',
      code: '',
      address: '',
      manager: '',
      staff: ''
    });
    
    toast.success('Branch updated successfully!');
  };

  const handleDeleteBranch = (id: string) => {
    const updatedBranches = branches.filter(branch => branch.id !== id);
    setBranches(updatedBranches);
    toast.success('Branch deleted successfully!');
  };

  const handleViewStaff = (branch: any) => {
    setSelectedBranch(branch);
    setShowStaffModal(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-[#1E1E1E] mb-2" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Admin Dashboard</h2>
          <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>System-wide monitoring and configuration</p>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-md p-6 border border-gray-300">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-[#F5F5F0] rounded-sm flex items-center justify-center border border-gray-300">
                  <Users className="w-6 h-6 text-[#0B1C2D]" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-700" />
              </div>
              <p className="text-[#5A5A5A] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Total Customers</p>
              <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 700, fontSize: '1.75rem', letterSpacing: '-0.02em' }}>{stats.totalCustomers.toLocaleString()}</p>
            </div>

            <div className="bg-white rounded-md p-6 border border-gray-300">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-[#F5F5F0] rounded-sm flex items-center justify-center border border-gray-300">
                  <DollarSign className="w-6 h-6 text-[#0B1C2D]" />
                </div>
                <Activity className="w-5 h-5 text-[#0B1C2D]" />
              </div>
              <p className="text-[#5A5A5A] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Total Transactions</p>
              <p className="text-[#1E1E1E] mb-1" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 700, fontSize: '1.75rem', letterSpacing: '-0.02em' }}>{stats.totalTransactions.toLocaleString()}</p>
              <p className="text-green-700" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>+{stats.todayTransactions} today</p>
            </div>

            <div className="bg-white rounded-md p-6 border border-gray-300">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-[#F5F5F0] rounded-sm flex items-center justify-center border border-gray-300">
                  <CreditCard className="w-6 h-6 text-[#0B1C2D]" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-700" />
              </div>
              <p className="text-[#5A5A5A] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Active Loans</p>
              <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 700, fontSize: '1.75rem', letterSpacing: '-0.02em' }}>{stats.totalLoans.toLocaleString()}</p>
            </div>

            <div className="bg-white rounded-md p-6 border border-gray-300">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-[#F5F5F0] rounded-sm flex items-center justify-center border border-gray-300">
                  <AlertTriangle className="w-6 h-6 text-[#8B0000]" />
                </div>
                <Building2 className="w-5 h-5 text-[#0B1C2D]" />
              </div>
              <p className="text-[#5A5A5A] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Flagged Transactions</p>
              <p className="text-[#1E1E1E] mb-1" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 700, fontSize: '1.75rem', letterSpacing: '-0.02em' }}>{stats.flaggedTransactions}</p>
              <p className="text-[#8B0000]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Requires review</p>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-md border border-gray-300 mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'overview'
                    ? 'border-[#C9A44C] text-[#1E1E1E]'
                    : 'border-transparent text-[#5A5A5A] hover:text-[#1E1E1E]'
                }`}
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: activeTab === 'overview' ? 500 : 400 }}
              >
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  System Overview
                </div>
              </button>
              <button
                onClick={() => setActiveTab('branches')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'branches'
                    ? 'border-[#C9A44C] text-[#1E1E1E]'
                    : 'border-transparent text-[#5A5A5A] hover:text-[#1E1E1E]'
                }`}
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: activeTab === 'branches' ? 500 : 400 }}
              >
                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5" />
                  Branch Management
                </div>
              </button>
              <button
                onClick={() => setActiveTab('audit')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'audit'
                    ? 'border-[#C9A44C] text-[#1E1E1E]'
                    : 'border-transparent text-[#5A5A5A] hover:text-[#1E1E1E]'
                }`}
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: activeTab === 'audit' ? 500 : 400 }}
              >
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Audit Logs
                </div>
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'settings'
                    ? 'border-[#C9A44C] text-[#1E1E1E]'
                    : 'border-transparent text-[#5A5A5A] hover:text-[#1E1E1E]'
                }`}
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: activeTab === 'settings' ? 500 : 400 }}
              >
                <div className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  System Settings
                </div>
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-[#1E1E1E] mb-4" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Transaction Volume</h3>
                  <div className="bg-white border border-gray-300 p-4 rounded-md">
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={transactionData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                        <XAxis dataKey="month" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }} stroke="#5A5A5A" />
                        <YAxis style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }} stroke="#5A5A5A" />
                        <Tooltip contentStyle={{ fontFamily: 'IBM Plex Sans, sans-serif', borderRadius: '6px', border: '1px solid #D1D5DB' }} />
                        <Line type="monotone" dataKey="amount" stroke="#0B1C2D" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div>
                  <h3 className="text-[#1E1E1E] mb-4" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Customer Growth</h3>
                  <div className="bg-white border border-gray-300 p-4 rounded-md">
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={customerGrowthData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                        <XAxis dataKey="month" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }} stroke="#5A5A5A" />
                        <YAxis style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }} stroke="#5A5A5A" />
                        <Tooltip contentStyle={{ fontFamily: 'IBM Plex Sans, sans-serif', borderRadius: '6px', border: '1px solid #D1D5DB' }} />
                        <Bar dataKey="customers" fill="#0B1C2D" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}

            {/* Branches Tab */}
            {activeTab === 'branches' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Branch Locations</h3>
                  <button 
                    className="px-4 py-2 bg-[#C9A44C] text-[#0B1C2D] rounded-md hover:bg-[#B8944A] transition-colors flex items-center gap-2" 
                    onClick={() => setShowAddBranchModal(true)}
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                  >
                    <Plus className="w-5 h-5" />
                    Add New Branch
                  </button>
                </div>

                <div className="space-y-4">
                  {branches.map((branch) => (
                    <div key={branch.id} className="border border-gray-300 rounded-md p-6 hover:border-[#1E1E1E] transition-all">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="text-[#1E1E1E] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 600 }}>{branch.name}</h4>
                          <p className="text-[#5A5A5A] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>{branch.address}</p>
                          <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Branch Code: <span className="text-[#1E1E1E]" style={{ fontWeight: 500 }}>{branch.code}</span></p>
                        </div>
                        <span className="px-3 py-1 bg-green-50 text-green-700 rounded-sm border border-green-200" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>
                          {branch.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-4 pt-4 border-t border-gray-200">
                        <div>
                          <p className="text-[#5A5A5A] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Branch Manager</p>
                          <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>{branch.manager}</p>
                        </div>
                        <div>
                          <p className="text-[#5A5A5A] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Staff Count</p>
                          <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>{branch.staff} employees</p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button 
                          className="px-4 py-2 bg-[#C9A44C] text-[#0B1C2D] rounded-md hover:bg-[#B8944A] transition-colors" 
                          onClick={() => {
                            setEditBranch({
                              id: branch.id,
                              name: branch.name,
                              code: branch.code,
                              address: branch.address,
                              manager: branch.manager,
                              staff: branch.staff.toString()
                            });
                            setShowEditBranchModal(true);
                          }}
                          style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                        >
                          Edit Details
                        </button>
                        <button 
                          className="px-4 py-2 bg-white border border-gray-300 text-[#1E1E1E] rounded-md hover:bg-[#F5F5F0] transition-colors" 
                          onClick={() => handleViewStaff(branch)}
                          style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                        >
                          View Staff
                        </button>
                        <button 
                          className="px-4 py-2 bg-white border border-[#8B0000] text-[#8B0000] rounded-md hover:bg-red-50 transition-colors" 
                          onClick={() => handleDeleteBranch(branch.id)}
                          style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                        >
                          Delete Branch
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Audit Logs Tab */}
            {activeTab === 'audit' && (
              <div>
                <h3 className="text-[#1E1E1E] mb-6" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>System Audit Logs</h3>
                <div className="space-y-4">
                  {auditLogs.map((log) => (
                    <div key={log.id} className="border border-gray-300 rounded-md p-4 hover:border-[#1E1E1E] transition-all">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-start gap-4 flex-1">
                          <div className="w-10 h-10 bg-[#F5F5F0] rounded-sm flex items-center justify-center flex-shrink-0 border border-gray-300">
                            <Activity className="w-5 h-5 text-[#0B1C2D]" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <span className="px-3 py-1 bg-[#F5F5F0] text-[#1E1E1E] rounded-sm border border-gray-300" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem', fontWeight: 500 }}>
                                {log.action}
                              </span>
                              <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>{new Date(log.timestamp).toLocaleString()}</p>
                            </div>
                            <p className="text-[#1E1E1E] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>{log.details}</p>
                            <div className="flex items-center gap-4 text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>
                              <span>User: <span className="text-[#1E1E1E]" style={{ fontWeight: 500 }}>{log.user}</span></span>
                              <span>IP: <span className="text-[#1E1E1E]" style={{ fontWeight: 500 }}>{log.ipAddress}</span></span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div>
                <h3 className="text-[#1E1E1E] mb-6" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>System Configuration</h3>
                <div className="max-w-2xl space-y-6">
                  <div className="border border-gray-300 rounded-md p-6">
                    <h4 className="text-[#1E1E1E] mb-4" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 600 }}>Account Settings</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Minimum Balance Requirement ($)</label>
                        <input
                          type="number"
                          value={systemSettings.minBalance}
                          onChange={(e) => setSystemSettings({ ...systemSettings, minBalance: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                        />
                      </div>

                      <div>
                        <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Savings Account Interest Rate (%)</label>
                        <input
                          type="number"
                          value={systemSettings.savingsInterest}
                          onChange={(e) => setSystemSettings({ ...systemSettings, savingsInterest: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                          step="0.1"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="border border-gray-300 rounded-md p-6">
                    <h4 className="text-[#1E1E1E] mb-4" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 600 }}>Transaction Limits</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Daily Transfer Limit ($)</label>
                        <input
                          type="number"
                          value={systemSettings.dailyTransferLimit}
                          onChange={(e) => setSystemSettings({ ...systemSettings, dailyTransferLimit: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="border border-gray-300 rounded-md p-6">
                    <h4 className="text-[#1E1E1E] mb-4" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 600 }}>Security Settings</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Session Timeout (minutes)</label>
                        <input
                          type="number"
                          value={systemSettings.sessionTimeout}
                          onChange={(e) => setSystemSettings({ ...systemSettings, sessionTimeout: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                        />
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => toast.success('System settings saved successfully!')}
                    className="w-full bg-[#C9A44C] text-[#0B1C2D] py-3 rounded-md hover:bg-[#B8944A] transition-colors"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                  >
                    Save Settings
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Add Branch Modal */}
      {showAddBranchModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-md p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Add New Branch</h3>
              <button
                onClick={() => setShowAddBranchModal(false)}
                className="text-[#5A5A5A] hover:text-[#1E1E1E]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleAddBranch}>
              <div className="space-y-4">
                <div>
                  <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Branch Name</label>
                  <input
                    type="text"
                    value={newBranch.name}
                    onChange={(e) => setNewBranch({ ...newBranch, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                    placeholder="e.g., Central Branch"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Branch Code</label>
                  <input
                    type="text"
                    value={newBranch.code}
                    onChange={(e) => setNewBranch({ ...newBranch, code: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                    placeholder="e.g., CORE0003"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Address</label>
                  <textarea
                    value={newBranch.address}
                    onChange={(e) => setNewBranch({ ...newBranch, address: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                    rows={3}
                    placeholder="Enter complete branch address"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Branch Manager</label>
                  <input
                    type="text"
                    value={newBranch.manager}
                    onChange={(e) => setNewBranch({ ...newBranch, manager: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                    placeholder="Manager name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Number of Staff</label>
                  <input
                    type="number"
                    value={newBranch.staff}
                    onChange={(e) => setNewBranch({ ...newBranch, staff: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                    placeholder="e.g., 20"
                    min="1"
                    required
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="submit"
                  className="flex-1 bg-[#C9A44C] text-[#0B1C2D] py-3 rounded-md hover:bg-[#B8944A] transition-colors flex items-center justify-center gap-2"
                  style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                >
                  <Plus className="w-5 h-5" />
                  Add Branch
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddBranchModal(false)}
                  className="flex-1 bg-white border border-gray-300 text-[#1E1E1E] py-3 rounded-md hover:bg-[#F5F5F0] transition-colors"
                  style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Branch Modal */}
      {showEditBranchModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-md p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Edit Branch Details</h3>
              <button
                onClick={() => setShowEditBranchModal(false)}
                className="text-[#5A5A5A] hover:text-[#1E1E1E]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleEditBranch}>
              <div className="space-y-4">
                <div>
                  <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Branch Name</label>
                  <input
                    type="text"
                    value={editBranch.name}
                    onChange={(e) => setEditBranch({ ...editBranch, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                    placeholder="e.g., Central Branch"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Branch Code</label>
                  <input
                    type="text"
                    value={editBranch.code}
                    onChange={(e) => setEditBranch({ ...editBranch, code: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                    placeholder="e.g., CORE0003"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Address</label>
                  <textarea
                    value={editBranch.address}
                    onChange={(e) => setEditBranch({ ...editBranch, address: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                    rows={3}
                    placeholder="Enter complete branch address"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Branch Manager</label>
                  <input
                    type="text"
                    value={editBranch.manager}
                    onChange={(e) => setEditBranch({ ...editBranch, manager: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                    placeholder="Manager name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Number of Staff</label>
                  <input
                    type="number"
                    value={editBranch.staff}
                    onChange={(e) => setEditBranch({ ...editBranch, staff: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                    placeholder="e.g., 20"
                    min="1"
                    required
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="submit"
                  className="flex-1 bg-[#C9A44C] text-[#0B1C2D] py-3 rounded-md hover:bg-[#B8944A] transition-colors"
                  style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                >
                  Update Branch
                </button>
                <button
                  type="button"
                  onClick={() => setShowEditBranchModal(false)}
                  className="flex-1 bg-white border border-gray-300 text-[#1E1E1E] py-3 rounded-md hover:bg-[#F5F5F0] transition-colors"
                  style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Staff Modal */}
      {showStaffModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-md p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-300">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Staff List for {selectedBranch?.name}</h3>
              <button
                onClick={() => setShowStaffModal(false)}
                className="text-[#5A5A5A] hover:text-[#1E1E1E]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              {mockStaffData[selectedBranch?.id]?.map((staff: any) => (
                <div key={staff.id} className="border border-gray-300 rounded-md p-4 hover:border-[#1E1E1E] transition-all">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-10 h-10 bg-[#F5F5F0] rounded-sm flex items-center justify-center flex-shrink-0 border border-gray-300">
                        <Users className="w-5 h-5 text-[#0B1C2D]" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="px-3 py-1 bg-[#F5F5F0] text-[#1E1E1E] rounded-sm border border-gray-300" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem', fontWeight: 500 }}>
                            {staff.role}
                          </span>
                          <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>{staff.name}</p>
                        </div>
                        <p className="text-[#5A5A5A] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>{staff.email}</p>
                        <div className="flex items-center gap-4 text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>
                          <span>Phone: <span className="text-[#1E1E1E]" style={{ fontWeight: 500 }}>{staff.phone}</span></span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}