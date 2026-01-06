import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../common/Header';
import { mockAccountService, mockTransactionService } from '../../services/mockApi';
import { 
  Wallet, ArrowUpRight, ArrowDownLeft, Receipt, 
  CreditCard, FileText, Settings, TrendingUp 
} from 'lucide-react';

export default function CustomerDashboard() {
  const [accounts, setAccounts] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [accountsData, transactionsData] = await Promise.all([
        mockAccountService.getAccounts(),
        mockTransactionService.getRecentTransactions(10)
      ]);
      setAccounts(accountsData);
      setTransactions(transactionsData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-[#1E1E1E] mb-2" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Welcome Back!</h2>
          <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Here's your account overview</p>
        </div>

        {/* Account Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {accounts.map((account) => (
            <div key={account.id} className="bg-white rounded-md p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Wallet className="w-5 h-5 text-[#0B1C2D]" />
                  <span className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>{account.accountType}</span>
                </div>
                <span className="px-3 py-1 rounded-sm text-green-700 bg-green-50 border border-green-200" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>
                  {account.status}
                </span>
              </div>
              <p className="text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>{account.accountNumber}</p>
              <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 700, fontSize: '1.5rem', letterSpacing: '-0.02em' }}>${account.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
              {account.maturityDate && (
                <p className="text-[#5A5A5A] mt-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Matures: {new Date(account.maturityDate).toLocaleDateString()}</p>
              )}
            </div>
          ))}
        </div>

        {/* Total Balance Card */}
        <div className="bg-[#0B1C2D] rounded-md p-8 mb-8 text-white border border-[#0B1C2D]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Total Balance</p>
              <h1 className="text-white mb-4" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 700, fontSize: '2.5rem', letterSpacing: '-0.02em' }}>${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h1>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#C9A44C]" />
                <span className="text-gray-300" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>+2.5% from last month</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-[#1E1E1E] mb-4" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link
              to="/customer/transfer"
              className="bg-white p-6 rounded-md border border-gray-300 hover:border-[#1E1E1E] transition-all flex flex-col items-center gap-3 text-center"
            >
              <div className="w-12 h-12 bg-[#F5F5F0] rounded-sm flex items-center justify-center">
                <ArrowUpRight className="w-6 h-6 text-[#1E1E1E]" />
              </div>
              <span className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Fund Transfer</span>
            </Link>

            <Link
              to="/customer/loans"
              className="bg-white p-6 rounded-md border border-gray-300 hover:border-[#1E1E1E] transition-all flex flex-col items-center gap-3 text-center"
            >
              <div className="w-12 h-12 bg-[#F5F5F0] rounded-sm flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-[#1E1E1E]" />
              </div>
              <span className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Apply for Loan</span>
            </Link>

            <button className="bg-white p-6 rounded-md border border-gray-300 hover:border-[#1E1E1E] transition-all flex flex-col items-center gap-3 text-center">
              <div className="w-12 h-12 bg-[#F5F5F0] rounded-sm flex items-center justify-center">
                <FileText className="w-6 h-6 text-[#1E1E1E]" />
              </div>
              <span className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Download Statement</span>
            </button>

            <button className="bg-white p-6 rounded-md border border-gray-300 hover:border-[#1E1E1E] transition-all flex flex-col items-center gap-3 text-center">
              <div className="w-12 h-12 bg-[#F5F5F0] rounded-sm flex items-center justify-center">
                <Settings className="w-6 h-6 text-[#1E1E1E]" />
              </div>
              <span className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Settings</span>
            </button>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-md border border-gray-300 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Recent Transactions</h3>
            <button className="text-[#1E1E1E] hover:text-[#5A5A5A] border-b border-[#1E1E1E] hover:border-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>View All</button>
          </div>

          <div className="space-y-4">
            {transactions.map((txn) => (
              <div key={txn.id} className="flex items-center justify-between p-4 hover:bg-[#FAF9F6] rounded-md transition-colors border border-transparent hover:border-gray-200">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-md flex items-center justify-center ${
                    txn.type === 'credit' ? 'bg-green-50 border border-green-200' : 'bg-orange-50 border border-orange-200'
                  }`}>
                    {txn.type === 'credit' ? (
                      <ArrowDownLeft className="w-5 h-5 text-green-700" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5 text-orange-700" />
                    )}
                  </div>
                  <div>
                    <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>{txn.description}</p>
                    <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>{new Date(txn.date).toLocaleDateString()} • {txn.referenceId}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`${
                    txn.type === 'credit' ? 'text-green-700' : 'text-orange-700'
                  }`} style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>
                    {txn.type === 'credit' ? '+' : '-'}${txn.amount.toFixed(2)}
                  </p>
                  <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Bal: ${txn.balance.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}