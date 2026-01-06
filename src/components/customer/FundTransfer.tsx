import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../common/Header';
import { mockBeneficiaryService, mockTransactionService, mockAccountService } from '../../services/mockApi';
import { ArrowLeft, Users, Plus, Send, Clock, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

type TabType = 'transfer' | 'beneficiaries' | 'history';

export default function FundTransfer() {
  const [activeTab, setActiveTab] = useState<TabType>('transfer');
  const [beneficiaries, setBeneficiaries] = useState<any[]>([]);
  const [accounts, setAccounts] = useState<any[]>([]);
  const [transferHistory, setTransferHistory] = useState<any[]>([]);
  const [showAddBeneficiary, setShowAddBeneficiary] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [pendingTransfer, setPendingTransfer] = useState<any>(null);

  const [transferForm, setTransferForm] = useState({
    fromAccount: '',
    beneficiaryId: '',
    amount: '',
    transferType: 'internal',
    remarks: ''
  });

  const [beneficiaryForm, setBeneficiaryForm] = useState({
    name: '',
    accountNumber: '',
    bankName: '',
    ifscCode: '',
    type: 'internal'
  });

  const [pin, setPin] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [benData, accData, txnData] = await Promise.all([
        mockBeneficiaryService.getBeneficiaries(),
        mockAccountService.getAccounts(),
        mockTransactionService.getRecentTransactions(20)
      ]);
      setBeneficiaries(benData);
      setAccounts(accData);
      setTransferHistory(txnData.filter(t => t.type === 'debit' && t.description.includes('Transfer')));
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPendingTransfer(transferForm);
    setShowPinModal(true);
  };

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (pin.length !== 4) {
      toast.error('Please enter a 4-digit PIN');
      return;
    }

    try {
      const result = await mockTransactionService.transfer(pendingTransfer);
      toast.success('Transfer successful!');
      setShowPinModal(false);
      setPin('');
      setPendingTransfer(null);
      setTransferForm({
        fromAccount: '',
        beneficiaryId: '',
        amount: '',
        transferType: 'internal',
        remarks: ''
      });
      loadData();
    } catch (error) {
      toast.error('Transfer failed. Please try again.');
    }
  };

  const handleAddBeneficiary = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mockBeneficiaryService.addBeneficiary(beneficiaryForm);
      toast.success('Beneficiary added successfully!');
      setShowAddBeneficiary(false);
      setBeneficiaryForm({
        name: '',
        accountNumber: '',
        bankName: '',
        ifscCode: '',
        type: 'internal'
      });
      loadData();
    } catch (error) {
      toast.error('Failed to add beneficiary');
    }
  };

  const selectedBeneficiary = beneficiaries.find(b => b.id === transferForm.beneficiaryId);

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link to="/customer" className="inline-flex items-center gap-2 text-[#1E1E1E] hover:text-[#5A5A5A] mb-4 border-b border-[#1E1E1E] hover:border-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <h2 className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Fund Transfer</h2>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-md border border-gray-300 mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('transfer')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'transfer'
                    ? 'border-[#C9A44C] text-[#1E1E1E]'
                    : 'border-transparent text-[#5A5A5A] hover:text-[#1E1E1E]'
                }`}
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: activeTab === 'transfer' ? 500 : 400 }}
              >
                <div className="flex items-center gap-2">
                  <Send className="w-5 h-5" />
                  Transfer Funds
                </div>
              </button>
              <button
                onClick={() => setActiveTab('beneficiaries')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'beneficiaries'
                    ? 'border-[#C9A44C] text-[#1E1E1E]'
                    : 'border-transparent text-[#5A5A5A] hover:text-[#1E1E1E]'
                }`}
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: activeTab === 'beneficiaries' ? 500 : 400 }}
              >
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Beneficiaries
                </div>
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'history'
                    ? 'border-[#C9A44C] text-[#1E1E1E]'
                    : 'border-transparent text-[#5A5A5A] hover:text-[#1E1E1E]'
                }`}
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: activeTab === 'history' ? 500 : 400 }}
              >
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Transfer History
                </div>
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* Transfer Tab */}
            {activeTab === 'transfer' && (
              <form onSubmit={handleTransferSubmit} className="max-w-2xl">
                <div className="space-y-6">
                  <div>
                    <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>From Account</label>
                    <select
                      value={transferForm.fromAccount}
                      onChange={(e) => setTransferForm({ ...transferForm, fromAccount: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                      style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                      required
                    >
                      <option value="">Select account</option>
                      {accounts.map((acc) => (
                        <option key={acc.id} value={acc.id}>
                          {acc.accountType} - {acc.accountNumber} (${acc.balance.toFixed(2)})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Transfer Type</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="transferType"
                          value="internal"
                          checked={transferForm.transferType === 'internal'}
                          onChange={(e) => setTransferForm({ ...transferForm, transferType: e.target.value as 'internal' | 'external' })}
                          className="w-4 h-4 accent-[#C9A44C]"
                        />
                        <span className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Internal (Bedrock Bank)</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          value="neft"
                          checked={transferForm.transferType === 'neft'}
                          onChange={(e) => setTransferForm({ ...transferForm, transferType: e.target.value })}
                          className="accent-[#C9A44C]"
                        />
                        <span className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>NEFT</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          value="imps"
                          checked={transferForm.transferType === 'imps'}
                          onChange={(e) => setTransferForm({ ...transferForm, transferType: e.target.value })}
                          className="accent-[#C9A44C]"
                        />
                        <span className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>IMPS</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Beneficiary</label>
                    <select
                      value={transferForm.beneficiaryId}
                      onChange={(e) => setTransferForm({ ...transferForm, beneficiaryId: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                      style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                      required
                    >
                      <option value="">Select beneficiary</option>
                      {beneficiaries.map((ben) => (
                        <option key={ben.id} value={ben.id}>
                          {ben.name} - {ben.accountNumber}
                        </option>
                      ))}
                    </select>
                  </div>

                  {selectedBeneficiary && (
                    <div className="bg-[#F5F5F0] p-4 rounded-md border border-gray-200">
                      <p className="text-[#5A5A5A] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Bank: <span className="text-[#1E1E1E]" style={{ fontWeight: 500 }}>{selectedBeneficiary.bankName}</span></p>
                      <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>IFSC: <span className="text-[#1E1E1E]" style={{ fontWeight: 500 }}>{selectedBeneficiary.ifscCode}</span></p>
                    </div>
                  )}

                  <div>
                    <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Amount</label>
                    <input
                      type="number"
                      value={transferForm.amount}
                      onChange={(e) => setTransferForm({ ...transferForm, amount: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                      style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                      placeholder="0.00"
                      min="1"
                      step="0.01"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Remarks (Optional)</label>
                    <textarea
                      value={transferForm.remarks}
                      onChange={(e) => setTransferForm({ ...transferForm, remarks: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                      style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                      rows={3}
                      placeholder="Enter transfer remarks"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#C9A44C] text-[#0B1C2D] py-3 rounded-md hover:bg-[#B8944A] transition-colors flex items-center justify-center gap-2"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                  >
                    <Send className="w-5 h-5" />
                    Proceed to Transfer
                  </button>
                </div>
              </form>
            )}

            {/* Beneficiaries Tab */}
            {activeTab === 'beneficiaries' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Manage Beneficiaries</h3>
                  <button
                    onClick={() => setShowAddBeneficiary(!showAddBeneficiary)}
                    className="flex items-center gap-2 px-4 py-2 bg-[#C9A44C] text-[#0B1C2D] rounded-md hover:bg-[#B8944A] transition-colors"
                    style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                  >
                    <Plus className="w-5 h-5" />
                    Add Beneficiary
                  </button>
                </div>

                {showAddBeneficiary && (
                  <form onSubmit={handleAddBeneficiary} className="bg-[#F5F5F0] p-6 rounded-md mb-6 border border-gray-300">
                    <h4 className="text-[#1E1E1E] mb-4" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 600 }}>Add New Beneficiary</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Beneficiary Name</label>
                        <input
                          type="text"
                          value={beneficiaryForm.name}
                          onChange={(e) => setBeneficiaryForm({ ...beneficiaryForm, name: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Account Number</label>
                        <input
                          type="text"
                          value={beneficiaryForm.accountNumber}
                          onChange={(e) => setBeneficiaryForm({ ...beneficiaryForm, accountNumber: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Bank Name</label>
                        <input
                          type="text"
                          value={beneficiaryForm.bankName}
                          onChange={(e) => setBeneficiaryForm({ ...beneficiaryForm, bankName: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>IFSC Code</label>
                        <input
                          type="text"
                          value={beneficiaryForm.ifscCode}
                          onChange={(e) => setBeneficiaryForm({ ...beneficiaryForm, ifscCode: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                          required
                        />
                      </div>
                    </div>
                    <div className="flex gap-3 mt-4">
                      <button
                        type="submit"
                        className="px-6 py-2 bg-[#C9A44C] text-[#0B1C2D] rounded-md hover:bg-[#B8944A] transition-colors"
                        style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                      >
                        Add Beneficiary
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAddBeneficiary(false)}
                        className="px-6 py-2 bg-white border border-gray-300 text-[#1E1E1E] rounded-md hover:bg-[#F5F5F0] transition-colors"
                        style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {beneficiaries.map((ben) => (
                    <div key={ben.id} className="bg-white border border-gray-300 rounded-md p-4 hover:border-[#1E1E1E] transition-all">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>{ben.name}</p>
                          <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>{ben.accountNumber}</p>
                        </div>
                        <span className="px-3 py-1 rounded-sm text-[#1E1E1E] bg-[#F5F5F0] border border-gray-300" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.75rem' }}>
                          {ben.type}
                        </span>
                      </div>
                      <div className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>
                        <p>{ben.bankName}</p>
                        <p>IFSC: {ben.ifscCode}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* History Tab */}
            {activeTab === 'history' && (
              <div>
                <h3 className="text-[#1E1E1E] mb-6" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Transfer History</h3>
                <div className="space-y-4">
                  {transferHistory.map((txn) => (
                    <div key={txn.id} className="bg-white border border-gray-300 rounded-md p-4 hover:border-[#1E1E1E] transition-all">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-[#F5F5F0] rounded-sm flex items-center justify-center border border-gray-300">
                            <Send className="w-5 h-5 text-[#1E1E1E]" />
                          </div>
                          <div>
                            <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>{txn.description}</p>
                            <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>{new Date(txn.date).toLocaleString()}</p>
                            <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Ref: {txn.referenceId}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>-${txn.amount.toFixed(2)}</p>
                          <span className="inline-flex items-center gap-1 text-green-700" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>
                            <CheckCircle className="w-4 h-4" />
                            Success
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* PIN Modal */}
      {showPinModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-md p-8 max-w-md w-full border border-gray-300">
            <h3 className="text-[#1E1E1E] mb-4" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Confirm Transfer</h3>
            <div className="bg-[#F5F5F0] p-4 rounded-md mb-6 border border-gray-200">
              <p className="text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Amount: <span className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600, fontSize: '1.25rem' }}>${pendingTransfer?.amount}</span></p>
              <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>To: <span className="text-[#1E1E1E]" style={{ fontWeight: 500 }}>{selectedBeneficiary?.name}</span></p>
            </div>
            <form onSubmit={handlePinSubmit}>
              <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Enter 4-Digit PIN</label>
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent mb-6 bg-white"
                style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                maxLength={4}
                placeholder="****"
                required
              />
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-[#C9A44C] text-[#0B1C2D] py-3 rounded-md hover:bg-[#B8944A] transition-colors"
                  style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                >
                  Confirm Transfer
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowPinModal(false);
                    setPin('');
                    setPendingTransfer(null);
                  }}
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
    </div>
  );
}