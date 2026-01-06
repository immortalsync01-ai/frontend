import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../common/Header';
import { mockLoanService } from '../../services/mockApi';
import { ArrowLeft, Calculator, CreditCard, Home, Car, FileText, DollarSign } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

type TabType = 'apply' | 'calculator' | 'my-loans' | 'services';

export default function LoanRequest() {
  const [activeTab, setActiveTab] = useState<TabType>('apply');
  const [loans, setLoans] = useState<any[]>([]);

  const [loanForm, setLoanForm] = useState({
    loanType: 'personal',
    amount: '',
    tenure: '12',
    purpose: '',
    employmentType: 'salaried',
    monthlyIncome: ''
  });

  const [emiCalculator, setEmiCalculator] = useState({
    principal: '',
    rate: '10.5',
    tenure: '12'
  });

  const [emiResult, setEmiResult] = useState<any>(null);

  useEffect(() => {
    loadLoans();
  }, []);

  const loadLoans = async () => {
    try {
      const data = await mockLoanService.getLoans();
      setLoans(data);
    } catch (error) {
      console.error('Error loading loans:', error);
    }
  };

  const handleLoanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await mockLoanService.applyLoan(loanForm);
      toast.success(`Loan application submitted! Application ID: ${result.applicationId}`);
      setLoanForm({
        loanType: 'personal',
        amount: '',
        tenure: '12',
        purpose: '',
        employmentType: 'salaried',
        monthlyIncome: ''
      });
      loadLoans();
    } catch (error) {
      toast.error('Failed to submit loan application');
    }
  };

  const calculateEMI = () => {
    if (!emiCalculator.principal || !emiCalculator.rate || !emiCalculator.tenure) {
      toast.error('Please fill all fields');
      return;
    }

    const result = mockLoanService.calculateEMI(
      parseFloat(emiCalculator.principal),
      parseFloat(emiCalculator.rate),
      parseInt(emiCalculator.tenure)
    );
    setEmiResult(result);
  };

  const loanTypes = [
    { id: 'personal', name: 'Personal Loan', icon: DollarSign, rate: '10.5%', color: '#0B1C2D' },
    { id: 'home', name: 'Home Loan', icon: Home, rate: '8.5%', color: '#0B1C2D' },
    { id: 'vehicle', name: 'Vehicle Loan', icon: Car, rate: '9.0%', color: '#0B1C2D' }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link to="/customer" className="inline-flex items-center gap-2 text-[#1E1E1E] hover:text-[#5A5A5A] mb-4 border-b border-[#1E1E1E] hover:border-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <h2 className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Loans & Services</h2>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-md border border-gray-300 mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('apply')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'apply'
                    ? 'border-[#C9A44C] text-[#1E1E1E]'
                    : 'border-transparent text-[#5A5A5A] hover:text-[#1E1E1E]'
                }`}
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: activeTab === 'apply' ? 500 : 400 }}
              >
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Apply for Loan
                </div>
              </button>
              <button
                onClick={() => setActiveTab('calculator')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'calculator'
                    ? 'border-[#C9A44C] text-[#1E1E1E]'
                    : 'border-transparent text-[#5A5A5A] hover:text-[#1E1E1E]'
                }`}
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: activeTab === 'calculator' ? 500 : 400 }}
              >
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5" />
                  EMI Calculator
                </div>
              </button>
              <button
                onClick={() => setActiveTab('my-loans')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'my-loans'
                    ? 'border-[#C9A44C] text-[#1E1E1E]'
                    : 'border-transparent text-[#5A5A5A] hover:text-[#1E1E1E]'
                }`}
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: activeTab === 'my-loans' ? 500 : 400 }}
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  My Loans
                </div>
              </button>
              <button
                onClick={() => setActiveTab('services')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'services'
                    ? 'border-[#C9A44C] text-[#1E1E1E]'
                    : 'border-transparent text-[#5A5A5A] hover:text-[#1E1E1E]'
                }`}
                style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: activeTab === 'services' ? 500 : 400 }}
              >
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Loan Services
                </div>
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* Apply for Loan Tab */}
            {activeTab === 'apply' && (
              <div>
                <h3 className="text-[#1E1E1E] mb-6" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Choose Loan Type</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  {loanTypes.map((type) => {
                    const Icon = type.icon;
                    return (
                      <button
                        key={type.id}
                        onClick={() => setLoanForm({ ...loanForm, loanType: type.id })}
                        className={`p-6 border-2 rounded-md transition-all ${
                          loanForm.loanType === type.id
                            ? 'border-[#C9A44C] bg-[#FFF9F0]'
                            : 'border-gray-300 hover:border-[#1E1E1E]'
                        }`}
                      >
                        <Icon className="w-8 h-8 mx-auto mb-3 text-[#0B1C2D]" />
                        <p className="text-[#1E1E1E] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>{type.name}</p>
                        <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Starting from {type.rate}</p>
                      </button>
                    );
                  })}
                </div>

                <form onSubmit={handleLoanSubmit} className="max-w-2xl">
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Loan Amount</label>
                        <input
                          type="number"
                          value={loanForm.amount}
                          onChange={(e) => setLoanForm({ ...loanForm, amount: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                          placeholder="Enter amount"
                          min="1000"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Tenure (Months)</label>
                        <select
                          value={loanForm.tenure}
                          onChange={(e) => setLoanForm({ ...loanForm, tenure: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                          required
                        >
                          <option value="12">12 months</option>
                          <option value="24">24 months</option>
                          <option value="36">36 months</option>
                          <option value="48">48 months</option>
                          <option value="60">60 months</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Purpose of Loan</label>
                      <textarea
                        value={loanForm.purpose}
                        onChange={(e) => setLoanForm({ ...loanForm, purpose: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                        style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                        rows={3}
                        placeholder="Describe the purpose of the loan"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Employment Type</label>
                        <select
                          value={loanForm.employmentType}
                          onChange={(e) => setLoanForm({ ...loanForm, employmentType: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                          required
                        >
                          <option value="salaried">Salaried</option>
                          <option value="self-employed">Self Employed</option>
                          <option value="business">Business Owner</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Monthly Income</label>
                        <input
                          type="number"
                          value={loanForm.monthlyIncome}
                          onChange={(e) => setLoanForm({ ...loanForm, monthlyIncome: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                          style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                          placeholder="Enter monthly income"
                          min="0"
                          required
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#C9A44C] text-[#0B1C2D] py-3 rounded-md hover:bg-[#B8944A] transition-colors flex items-center justify-center gap-2"
                      style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                    >
                      <FileText className="w-5 h-5" />
                      Submit Loan Application
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* EMI Calculator Tab */}
            {activeTab === 'calculator' && (
              <div className="max-w-2xl">
                <h3 className="text-[#1E1E1E] mb-6" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Calculate Your EMI</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Loan Amount</label>
                      <input
                        type="number"
                        value={emiCalculator.principal}
                        onChange={(e) => setEmiCalculator({ ...emiCalculator, principal: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                        style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                        placeholder="Enter loan amount"
                      />
                    </div>

                    <div>
                      <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Interest Rate (%)</label>
                      <input
                        type="number"
                        value={emiCalculator.rate}
                        onChange={(e) => setEmiCalculator({ ...emiCalculator, rate: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                        style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                        placeholder="Enter interest rate"
                        step="0.1"
                      />
                    </div>

                    <div>
                      <label className="block text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Tenure (Months)</label>
                      <input
                        type="number"
                        value={emiCalculator.tenure}
                        onChange={(e) => setEmiCalculator({ ...emiCalculator, tenure: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                        style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                        placeholder="Enter tenure"
                      />
                    </div>

                    <button
                      onClick={calculateEMI}
                      className="w-full bg-[#C9A44C] text-[#0B1C2D] py-3 rounded-md hover:bg-[#B8944A] transition-colors flex items-center justify-center gap-2"
                      style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
                    >
                      <Calculator className="w-5 h-5" />
                      Calculate EMI
                    </button>
                  </div>

                  {emiResult && (
                    <div className="space-y-4">
                      <div className="bg-[#0B1C2D] rounded-md p-6 text-white border border-[#0B1C2D]">
                        <p className="text-gray-300 mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Monthly EMI</p>
                        <h2 className="text-white" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 700, fontSize: '2rem', letterSpacing: '-0.02em' }}>${emiResult.emi.toLocaleString()}</h2>
                      </div>

                      <div className="bg-white border border-gray-300 rounded-md p-6">
                        <div className="space-y-4">
                          <div className="flex justify-between">
                            <span className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Principal Amount</span>
                            <span className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>${parseFloat(emiCalculator.principal).toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Total Interest</span>
                            <span className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>${emiResult.totalInterest.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between border-t border-gray-200 pt-4">
                            <span className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Total Amount</span>
                            <span className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>${emiResult.totalAmount.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* My Loans Tab */}
            {activeTab === 'my-loans' && (
              <div>
                <h3 className="text-[#1E1E1E] mb-6" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Active Loans</h3>
                <div className="space-y-4">
                  {loans.map((loan) => (
                    <div key={loan.id} className="bg-white border border-gray-300 rounded-md p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="text-[#1E1E1E] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 600 }}>{loan.type}</h4>
                          <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Loan ID: {loan.id}</p>
                        </div>
                        <span className="px-3 py-1 bg-green-50 text-green-700 rounded-sm border border-green-200" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>
                          {loan.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-[#5A5A5A] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Sanctioned Amount</p>
                          <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>${loan.sanctionedAmount.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-[#5A5A5A] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Interest Rate</p>
                          <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>{loan.interestRate}%</p>
                        </div>
                        <div>
                          <p className="text-[#5A5A5A] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Monthly EMI</p>
                          <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>${loan.emi.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-[#5A5A5A] mb-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Tenure</p>
                          <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>{loan.tenure} months</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <div>
                          <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '0.875rem' }}>Next Due Date</p>
                          <p className="text-[#1E1E1E]" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>{new Date(loan.nextDueDate).toLocaleDateString()}</p>
                        </div>
                        <button className="px-6 py-2 bg-[#C9A44C] text-[#0B1C2D] rounded-md hover:bg-[#B8944A] transition-colors" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>
                          Pay EMI
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Service Requests Tab */}
            {activeTab === 'services' && (
              <div>
                <h3 className="text-[#1E1E1E] mb-6" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 600 }}>Request Banking Services</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button className="p-6 border border-gray-300 rounded-md hover:border-[#1E1E1E] transition-all text-left">
                    <h4 className="text-[#1E1E1E] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 600 }}>Request Cheque Book</h4>
                    <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Order a new cheque book for your account</p>
                  </button>

                  <button className="p-6 border border-gray-300 rounded-md hover:border-[#1E1E1E] transition-all text-left">
                    <h4 className="text-[#1E1E1E] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 600 }}>Block Debit Card</h4>
                    <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Temporarily or permanently block your card</p>
                  </button>

                  <button className="p-6 border border-gray-300 rounded-md hover:border-[#1E1E1E] transition-all text-left">
                    <h4 className="text-[#1E1E1E] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 600 }}>Request New Card</h4>
                    <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Apply for a new debit or credit card</p>
                  </button>

                  <button className="p-6 border border-gray-300 rounded-md hover:border-[#1E1E1E] transition-all text-left">
                    <h4 className="text-[#1E1E1E] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 600 }}>Update KYC Documents</h4>
                    <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Upload or update your KYC documents</p>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}