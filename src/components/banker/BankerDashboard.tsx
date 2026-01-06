import { useState, useEffect } from 'react';
import Header from '../common/Header';
import { mockBankerService, mockLoanService } from '../../services/mockApi';
import { 
  Search, UserCheck, FileCheck, DollarSign, 
  CheckCircle, XCircle, Users, CreditCard 
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

type TabType = 'kyc' | 'customers' | 'loans' | 'transactions';

export default function BankerDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('kyc');
  const [pendingKYC, setPendingKYC] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [pendingLoans, setPendingLoans] = useState<any[]>([]);
  const [selectedKYC, setSelectedKYC] = useState<any>(null);

  const [cashTransaction, setCashTransaction] = useState({
    accountNumber: '',
    type: 'deposit',
    amount: '',
    remarks: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const kycData = await mockBankerService.getPendingKYC();
      setPendingKYC(kycData);
      
      const loansData = await mockLoanService.getLoans();
      setPendingLoans(loansData.filter(l => l.status === 'Pending'));
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleSearchCustomer = async () => {
    if (!searchQuery.trim()) return;
    
    try {
      const results = await mockBankerService.searchCustomer(searchQuery);
      setSearchResults(results);
    } catch (error) {
      toast.error('Error searching customer');
    }
  };

  const handleApproveKYC = async (kycId: string) => {
    try {
      await mockBankerService.approveKYC(kycId);
      toast.success('KYC approved successfully');
      loadData();
      setSelectedKYC(null);
    } catch (error) {
      toast.error('Failed to approve KYC');
    }
  };

  const handleRejectKYC = async (kycId: string) => {
    const reason = prompt('Enter rejection reason:');
    if (!reason) return;

    try {
      await mockBankerService.rejectKYC(kycId, reason);
      toast.success('KYC rejected');
      loadData();
      setSelectedKYC(null);
    } catch (error) {
      toast.error('Failed to reject KYC');
    }
  };

  const handleCashTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      toast.success(`Cash ${cashTransaction.type} of $${cashTransaction.amount} processed successfully`);
      setCashTransaction({
        accountNumber: '',
        type: 'deposit',
        amount: '',
        remarks: ''
      });
    } catch (error) {
      toast.error('Transaction failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-[#1E1E1E] mb-2" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Banker Operations</h2>
          <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Manage KYC verifications, customer accounts, and approve loans</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-md border border-gray-300 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-[#F5F5F0] rounded-sm flex items-center justify-center border border-gray-300">
                <UserCheck className="w-6 h-6 text-[#0B1C2D]" />
              </div>
            </div>
            <p className="text-[#5A5A5A] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Pending KYC</p>
            <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 700, fontSize: '1.75rem', letterSpacing: '-0.02em' }}>{pendingKYC.length}</p>
          </div>

          <div className="bg-white rounded-md border border-gray-300 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-[#F5F5F0] rounded-sm flex items-center justify-center border border-gray-300">
                <FileCheck className="w-6 h-6 text-[#0B1C2D]" />
              </div>
            </div>
            <p className="text-[#5A5A5A] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Pending Loans</p>
            <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 700, fontSize: '1.75rem', letterSpacing: '-0.02em' }}>{pendingLoans.length}</p>
          </div>

          <div className="bg-white rounded-md border border-gray-300 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-[#F5F5F0] rounded-sm flex items-center justify-center border border-gray-300">
                <DollarSign className="w-6 h-6 text-[#0B1C2D]" />
              </div>
            </div>
            <p className="text-[#5A5A5A] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Today's Transactions</p>
            <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 700, fontSize: '1.75rem', letterSpacing: '-0.02em' }}>24</p>
          </div>

          <div className="bg-white rounded-md border border-gray-300 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-[#F5F5F0] rounded-sm flex items-center justify-center border border-gray-300">
                <Users className="w-6 h-6 text-[#0B1C2D]" />
              </div>
            </div>
            <p className="text-[#5A5A5A] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Active Customers</p>
            <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 700, fontSize: '1.75rem', letterSpacing: '-0.02em' }}>1,248</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-md border border-gray-300 mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('kyc')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'kyc'
                    ? 'border-[#C9A44C] text-[#1E1E1E]'
                    : 'border-transparent text-[#5A5A5A] hover:text-[#1E1E1E]'
                }`}
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: activeTab === 'kyc' ? 500 : 400 }}
              >
                <div className="flex items-center gap-2">
                  <UserCheck className="w-5 h-5" />
                  KYC Verification
                </div>
              </button>
              <button
                onClick={() => setActiveTab('customers')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'customers'
                    ? 'border-[#C9A44C] text-[#1E1E1E]'
                    : 'border-transparent text-[#5A5A5A] hover:text-[#1E1E1E]'
                }`}
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: activeTab === 'customers' ? 500 : 400 }}
              >
                <div className="flex items-center gap-2">
                  <Search className="w-5 h-5" />
                  Customer Search
                </div>
              </button>
              <button
                onClick={() => setActiveTab('loans')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'loans'
                    ? 'border-[#C9A44C] text-[#1E1E1E]'
                    : 'border-transparent text-[#5A5A5A] hover:text-[#1E1E1E]'
                }`}
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: activeTab === 'loans' ? 500 : 400 }}
              >
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Loan Approvals
                </div>
              </button>
              <button
                onClick={() => setActiveTab('transactions')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'transactions'
                    ? 'border-[#C9A44C] text-[#1E1E1E]'
                    : 'border-transparent text-[#5A5A5A] hover:text-[#1E1E1E]'
                }`}
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: activeTab === 'transactions' ? 500 : 400 }}
              >
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Cash Transactions
                </div>
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* KYC Tab */}
            {activeTab === 'kyc' && (
              <div>
                <h3 className="text-[#1E1E1E] mb-6" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Pending KYC Verifications</h3>
                <div className="space-y-4">
                  {pendingKYC.map((kyc) => (
                    <div key={kyc.id} className="border border-gray-300 rounded-md p-6 hover:border-[#1E1E1E] transition-all">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="text-[#1E1E1E] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 600 }}>{kyc.customerName}</h4>
                          <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Account: {kyc.accountNumber}</p>
                          <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Customer ID: {kyc.customerId}</p>
                        </div>
                        <span className="px-3 py-1 bg-orange-50 text-orange-700 rounded-sm border border-orange-200" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>
                          {kyc.status}
                        </span>
                      </div>

                      <div className="bg-[#F5F5F0] p-4 rounded-md mb-4 border border-gray-200">
                        <p className="text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Document Type: <span className="text-[#1E1E1E]" style={{ fontWeight: 500 }}>{kyc.documentType}</span></p>
                        <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Submitted: <span className="text-[#1E1E1E]" style={{ fontWeight: 500 }}>{new Date(kyc.submittedDate).toLocaleString()}</span></p>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => setSelectedKYC(kyc)}
                          className="px-6 py-2 bg-white border border-gray-300 text-[#1E1E1E] rounded-md hover:bg-[#F5F5F0] transition-colors"
                          style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                        >
                          Review Documents
                        </button>
                        <button
                          onClick={() => handleApproveKYC(kyc.id)}
                          className="flex items-center gap-2 px-6 py-2 bg-[#C9A44C] text-[#0B1C2D] rounded-md hover:bg-[#B8944A] transition-colors"
                          style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                        >
                          <CheckCircle className="w-4 h-4" />
                          Approve
                        </button>
                        <button
                          onClick={() => handleRejectKYC(kyc.id)}
                          className="flex items-center gap-2 px-6 py-2 bg-white border border-[#8B0000] text-[#8B0000] rounded-md hover:bg-red-50 transition-colors"
                          style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                        >
                          <XCircle className="w-4 h-4" />
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Customer Search Tab */}
            {activeTab === 'customers' && (
              <div>
                <h3 className="text-[#1E1E1E] mb-6" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Search Customer</h3>
                <div className="flex gap-3 mb-6">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                    placeholder="Search by Account Number, Name, or Customer ID"
                    onKeyPress={(e) => e.key === 'Enter' && handleSearchCustomer()}
                  />
                  <button
                    onClick={handleSearchCustomer}
                    className="px-6 py-3 bg-[#C9A44C] text-[#0B1C2D] rounded-md hover:bg-[#B8944A] transition-colors flex items-center gap-2"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                  >
                    <Search className="w-5 h-5" />
                    Search
                  </button>
                </div>

                {searchResults.length > 0 && (
                  <div className="space-y-4">
                    {searchResults.map((customer) => (
                      <div key={customer.id} className="border border-gray-300 rounded-md p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h4 className="text-[#1E1E1E] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 600 }}>{customer.name}</h4>
                            <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Account: {customer.accountNumber}</p>
                            <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Email: {customer.email}</p>
                            <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Phone: {customer.phone}</p>
                          </div>
                          <div className="text-right">
                            <span className="px-3 py-1 bg-green-50 text-green-700 rounded-sm block mb-2 border border-green-200" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>
                              {customer.kycStatus}
                            </span>
                            <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-sm block border border-blue-200" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>
                              {customer.accountStatus}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <button className="px-4 py-2 bg-[#C9A44C] text-[#0B1C2D] rounded-md hover:bg-[#B8944A] transition-colors" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>
                            View Details
                          </button>
                          <button className="px-4 py-2 bg-white border border-gray-300 text-[#1E1E1E] rounded-md hover:bg-[#F5F5F0] transition-colors" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>
                            Transaction History
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Loans Tab */}
            {activeTab === 'loans' && (
              <div>
                <h3 className="text-[#1E1E1E] mb-6" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Pending Loan Applications</h3>
                <div className="space-y-4">
                  {pendingLoans.length === 0 ? (
                    <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>No pending loan applications</p>
                  ) : (
                    pendingLoans.map((loan) => (
                      <div key={loan.id} className="border border-gray-300 rounded-md p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h4 className="text-[#1E1E1E] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 600 }}>{loan.type}</h4>
                            <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Amount: <span style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }} className="text-[#1E1E1E]">${loan.amount.toLocaleString()}</span></p>
                            <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Tenure: {loan.tenure} months</p>
                          </div>
                          <span className="px-3 py-1 bg-orange-50 text-orange-700 rounded-sm border border-orange-200" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>
                            {loan.status}
                          </span>
                        </div>
                        <div className="flex gap-3">
                          <button className="px-6 py-2 bg-[#C9A44C] text-[#0B1C2D] rounded-md hover:bg-[#B8944A] transition-colors" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>
                            Approve
                          </button>
                          <button className="px-6 py-2 bg-white border border-[#8B0000] text-[#8B0000] rounded-md hover:bg-red-50 transition-colors" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>
                            Reject
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Cash Transactions Tab */}
            {activeTab === 'transactions' && (
              <div>
                <h3 className="text-[#1E1E1E] mb-6" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Process Cash Transactions</h3>
                <form onSubmit={handleCashTransaction} className="max-w-2xl">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Account Number</label>
                      <input
                        type="text"
                        value={cashTransaction.accountNumber}
                        onChange={(e) => setCashTransaction({ ...cashTransaction, accountNumber: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                        style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                        placeholder="Enter account number"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Transaction Type</label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2">
                          <input
                            type="radio"
                            value="deposit"
                            checked={cashTransaction.type === 'deposit'}
                            onChange={(e) => setCashTransaction({ ...cashTransaction, type: e.target.value })}
                            className="accent-[#C9A44C]"
                          />
                          <span className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Cash Deposit</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input
                            type="radio"
                            value="withdrawal"
                            checked={cashTransaction.type === 'withdrawal'}
                            onChange={(e) => setCashTransaction({ ...cashTransaction, type: e.target.value })}
                            className="accent-[#C9A44C]"
                          />
                          <span className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Cash Withdrawal</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Amount</label>
                      <input
                        type="number"
                        value={cashTransaction.amount}
                        onChange={(e) => setCashTransaction({ ...cashTransaction, amount: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                        style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                        placeholder="0.00"
                        min="1"
                        step="0.01"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Remarks</label>
                      <textarea
                        value={cashTransaction.remarks}
                        onChange={(e) => setCashTransaction({ ...cashTransaction, remarks: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                        style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                        rows={3}
                        placeholder="Enter transaction remarks"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#C9A44C] text-[#0B1C2D] py-3 rounded-md hover:bg-[#B8944A] transition-colors"
                      style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                    >
                      Process Transaction
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* KYC Review Modal */}
      {selectedKYC && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-md p-8 max-w-2xl w-full border border-gray-300">
            <h3 className="text-[#1E1E1E] mb-4" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>KYC Document Review</h3>
            <div className="space-y-4 mb-6">
              <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Customer: <span className="text-[#1E1E1E]" style={{ fontWeight: 500 }}>{selectedKYC.customerName}</span></p>
              <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Account: <span className="text-[#1E1E1E]" style={{ fontWeight: 500 }}>{selectedKYC.accountNumber}</span></p>
              <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Document Type: <span className="text-[#1E1E1E]" style={{ fontWeight: 500 }}>{selectedKYC.documentType}</span></p>
              
              <div className="bg-[#F5F5F0] p-8 rounded-md text-center border border-gray-300">
                <FileCheck className="w-16 h-16 text-[#5A5A5A] mx-auto mb-4" />
                <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Document preview would appear here</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => handleApproveKYC(selectedKYC.id)}
                className="flex-1 bg-[#C9A44C] text-[#0B1C2D] py-3 rounded-md hover:bg-[#B8944A] transition-colors"
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
              >
                Approve KYC
              </button>
              <button
                onClick={() => handleRejectKYC(selectedKYC.id)}
                className="flex-1 bg-white border border-[#8B0000] text-[#8B0000] py-3 rounded-md hover:bg-red-50 transition-colors"
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
              >
                Reject KYC
              </button>
              <button
                onClick={() => setSelectedKYC(null)}
                className="flex-1 bg-white border border-gray-300 text-[#1E1E1E] py-3 rounded-md hover:bg-[#F5F5F0] transition-colors"
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}