// Mock API Service
// Replace these with actual Spring Boot API calls

const API_BASE_URL = 'http://localhost:8080/api';

// Mock users for demonstration
const MOCK_USERS = {
  customer: {
    id: 'cust_001',
    username: 'customer',
    email: 'customer@bedrockbank.com',
    role: 'customer' as const,
    fullName: 'John Doe',
    accountNumber: 'ACC1234567890',
    phone: '+1-555-0123'
  },
  banker: {
    id: 'bank_001',
    username: 'banker',
    email: 'banker@bedrockbank.com',
    role: 'banker' as const,
    fullName: 'Jane Smith',
    phone: '+1-555-0456'
  },
  admin: {
    id: 'admin_001',
    username: 'admin',
    email: 'admin@bedrockbank.com',
    role: 'admin' as const,
    fullName: 'Admin User',
    phone: '+1-555-0789'
  }
};

export const mockAuthService = {
  login: async (username: string, password: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Mock validation
    const user = MOCK_USERS[username as keyof typeof MOCK_USERS];
    if (!user || password !== 'password123') {
      throw new Error('Invalid credentials');
    }

    return {
      token: `mock_jwt_token_${Date.now()}`,
      user
    };
  }
};

export const mockAccountService = {
  getAccounts: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      {
        id: 'acc_1',
        accountNumber: 'ACC1234567890',
        accountType: 'Savings',
        balance: 45678.50,
        currency: 'USD',
        status: 'Active'
      },
      {
        id: 'acc_2',
        accountNumber: 'ACC1234567891',
        accountType: 'Current',
        balance: 12345.75,
        currency: 'USD',
        status: 'Active'
      },
      {
        id: 'acc_3',
        accountNumber: 'ACC1234567892',
        accountType: 'Fixed Deposit',
        balance: 100000.00,
        currency: 'USD',
        status: 'Active',
        maturityDate: '2025-12-31'
      }
    ];
  }
};

export const mockTransactionService = {
  getRecentTransactions: async (limit: number = 10) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      {
        id: 'txn_001',
        date: '2025-12-14T10:30:00',
        type: 'credit',
        description: 'Salary Credit',
        amount: 5000.00,
        balance: 45678.50,
        referenceId: 'REF123456'
      },
      {
        id: 'txn_002',
        date: '2025-12-13T15:45:00',
        type: 'debit',
        description: 'Online Transfer to John Smith',
        amount: 500.00,
        balance: 40678.50,
        referenceId: 'REF123455'
      },
      {
        id: 'txn_003',
        date: '2025-12-12T09:20:00',
        type: 'debit',
        description: 'ATM Withdrawal',
        amount: 200.00,
        balance: 41178.50,
        referenceId: 'REF123454'
      },
      {
        id: 'txn_004',
        date: '2025-12-11T14:10:00',
        type: 'credit',
        description: 'Refund from Amazon',
        amount: 89.99,
        balance: 41378.50,
        referenceId: 'REF123453'
      },
      {
        id: 'txn_005',
        date: '2025-12-10T11:30:00',
        type: 'debit',
        description: 'Utility Bill Payment',
        amount: 150.00,
        balance: 41288.51,
        referenceId: 'REF123452'
      }
    ];
  },

  transfer: async (data: any) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      success: true,
      transactionId: `TXN${Date.now()}`,
      message: 'Transfer successful',
      timestamp: new Date().toISOString()
    };
  }
};

export const mockBeneficiaryService = {
  getBeneficiaries: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      {
        id: 'ben_1',
        name: 'Sarah Johnson',
        accountNumber: 'ACC9876543210',
        bankName: 'Bedrock Bank',
        ifscCode: 'CORE0001234',
        type: 'internal'
      },
      {
        id: 'ben_2',
        name: 'Michael Brown',
        accountNumber: 'ACC5555555555',
        bankName: 'Other Bank',
        ifscCode: 'OTHR0005678',
        type: 'external'
      }
    ];
  },

  addBeneficiary: async (data: any) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      id: `ben_${Date.now()}`,
      ...data
    };
  }
};

export const mockLoanService = {
  getLoans: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      {
        id: 'loan_1',
        type: 'Personal Loan',
        amount: 50000,
        sanctionedAmount: 50000,
        interestRate: 10.5,
        tenure: 36,
        emi: 1617.54,
        status: 'Active',
        disbursementDate: '2024-01-15',
        nextDueDate: '2025-12-15'
      }
    ];
  },

  applyLoan: async (data: any) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    return {
      applicationId: `LOAN${Date.now()}`,
      status: 'Pending',
      message: 'Loan application submitted successfully'
    };
  },

  calculateEMI: (principal: number, rate: number, tenure: number) => {
    const monthlyRate = rate / 12 / 100;
    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / 
                 (Math.pow(1 + monthlyRate, tenure) - 1);
    return {
      emi: parseFloat(emi.toFixed(2)),
      totalAmount: parseFloat((emi * tenure).toFixed(2)),
      totalInterest: parseFloat((emi * tenure - principal).toFixed(2))
    };
  }
};

export const mockBankerService = {
  getPendingKYC: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      {
        id: 'kyc_1',
        customerId: 'cust_101',
        customerName: 'Alice Williams',
        accountNumber: 'ACC2222222222',
        documentType: 'Passport',
        submittedDate: '2025-12-10T09:00:00',
        status: 'Pending'
      },
      {
        id: 'kyc_2',
        customerId: 'cust_102',
        customerName: 'Bob Martinez',
        accountNumber: 'ACC3333333333',
        documentType: 'Driver License',
        submittedDate: '2025-12-11T14:30:00',
        status: 'Pending'
      }
    ];
  },

  approveKYC: async (kycId: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, message: 'KYC approved successfully' };
  },

  rejectKYC: async (kycId: string, reason: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, message: 'KYC rejected' };
  },

  searchCustomer: async (query: string) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      {
        id: 'cust_201',
        name: 'David Chen',
        accountNumber: 'ACC4444444444',
        email: 'david.chen@email.com',
        phone: '+1-555-0101',
        kycStatus: 'Verified',
        accountStatus: 'Active'
      }
    ];
  }
};

export const mockAdminService = {
  getSystemStats: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return {
      totalCustomers: 12458,
      totalTransactions: 45678,
      totalLoans: 3421,
      activeBranches: 45,
      todayTransactions: 1234,
      flaggedTransactions: 12
    };
  },

  getAuditLogs: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      {
        id: 'log_1',
        timestamp: '2025-12-14T10:45:00',
        user: 'banker@bedrockbank.com',
        action: 'KYC_APPROVED',
        details: 'Approved KYC for customer ACC2222222222',
        ipAddress: '192.168.1.100'
      },
      {
        id: 'log_2',
        timestamp: '2025-12-14T10:30:00',
        user: 'admin@bedrockbank.com',
        action: 'INTEREST_RATE_UPDATED',
        details: 'Updated savings account interest rate to 4.5%',
        ipAddress: '192.168.1.101'
      }
    ];
  },

  getBranches: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [
      {
        id: 'branch_1',
        name: 'Main Branch',
        code: 'CORE0001',
        address: '123 Main Street, New York, NY 10001',
        manager: 'Robert Johnson',
        staff: 25,
        status: 'Active'
      },
      {
        id: 'branch_2',
        name: 'Downtown Branch',
        code: 'CORE0002',
        address: '456 Park Avenue, New York, NY 10022',
        manager: 'Emily Davis',
        staff: 18,
        status: 'Active'
      }
    ];
  }
};