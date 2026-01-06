import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { LogIn, Eye, EyeOff, Loader2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import bedrockLogo from 'figma:asset/4faa6e5f5fd49e46f84922372032068816e73331.png';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(username, password);
      toast.success('Login successful');
      
      // Navigation is handled by the Routes component based on role
    } catch (error) {
      toast.error('Invalid credentials. Try: customer/banker/admin with password: password123');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF9F6] px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-md shadow-lg border border-gray-200 p-8">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <img src={bedrockLogo} alt="Bedrock Bank" className="w-20 h-20 rounded-md" />
            </div>
            <h1 className="text-[#0B1C2D] mb-2" style={{ fontFamily: 'IBM Plex Serif, serif', fontWeight: 700 }}>Bedrock Bank</h1>
            <p className="text-[#5A5A5A]" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>Secure Banking Portal</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-[#1E1E1E] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                placeholder="Enter your username"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-[#1E1E1E] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#C9A44C] focus:border-transparent bg-white"
                  style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-3 text-gray-500"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#C9A44C] text-[#0B1C2D] py-3 rounded-md hover:bg-[#B8944A] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Logging in...
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  Login
                </>
              )}
            </button>
          </form>

          <div className="mt-6 p-4 bg-[#F5F5F0] rounded-md border border-gray-200">
            <p className="text-[#5A5A5A] mb-2" style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 500 }}>Demo Credentials:</p>
            <div className="space-y-1" style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}>
              <p className="text-[#1E1E1E]">Customer: <code className="bg-white px-2 py-1 rounded border border-gray-300">customer / password123</code></p>
              <p className="text-[#1E1E1E]">Banker: <code className="bg-white px-2 py-1 rounded border border-gray-300">banker / password123</code></p>
              <p className="text-[#1E1E1E]">Admin: <code className="bg-white px-2 py-1 rounded border border-gray-300">admin / password123</code></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}