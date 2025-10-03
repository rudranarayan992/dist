import React, { useState, useRef, useEffect } from 'react';
import { Search, Menu, Settings, HelpCircle, RotateCcw, Sun as Tune, Shield, Key, X } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
  onSearch: (query: string) => void;
  onManageAccount: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick, onSearch, onManageAccount }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isRecoveryModalOpen, setIsRecoveryModalOpen] = useState(false);
  const [recoveryProgress, setRecoveryProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const startPasswordRecovery = () => {
    setIsRecoveryModalOpen(true);
    setIsProcessing(true);
    setRecoveryProgress(0);
    
    const interval = setInterval(() => {
      setRecoveryProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          return 100;
        }
        return prev + Math.random() * 5;
      });
    }, 80);
  };

  const closeRecoveryModal = () => {
    setIsRecoveryModalOpen(false);
    setIsProcessing(false);
  };
  return (
    <>
      <header className="h-16 border-b border-gray-200 flex items-center justify-between px-4 bg-white">
        <div className="flex items-center gap-2">
          <button
            onClick={onMenuClick}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            title="Main menu"
          >
            <Menu size={20} />
          </button>
          <img 
            src="https://www.gstatic.com/images/branding/product/1x/gmail_2020q4_48dp.png" 
            alt="Gmail" 
            className="h-8 w-8"
          />
          <span className="text-[22px] font-semibold text-gray-700">Gmail</span>
        </div>

        {/* Search */}
        <div className="relative max-w-3xl w-full mx-6">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search mail"
              src="https://lh3.googleusercontent.com/a-/ALV-UjXIrhJifcXPEY7mfFj2rjGp5CHhzmzaLl07PQUjewNhGLeF1enTWQ"
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-100 rounded-full pl-11 pr-11 py-2 outline-none focus:bg-white focus:ring-0 border border-transparent focus:border-gray-200 transition-all"
            />
            <Tune size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
          </form>
        </div>

        <div className="flex items-center gap-1">
          {/* Password Recovery */}
          <button 
            onClick={startPasswordRecovery}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors" 
            title="Password Recovery"
          >
            <Shield size={20} className="text-gray-600" />
          </button>

          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors" title="Refresh">
            <RotateCcw size={20} className="text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors" title="Settings">
            <Settings size={20} className="text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors" title="Support">
            <HelpCircle size={20} className="text-gray-600" />
          </button>

          {/* Profile */}
          <div className="relative ml-2" ref={profileRef}>
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="h-8 w-8 rounded-full overflow-hidden border border-gray-200"
            >
              <img 
                src="https://lh3.googleusercontent.com/a-/ALV-UjXIrhJifcXPEY7mfFj2rjGp5CHhzmzaLl07PQUjewNhGLeF1enTWQ"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </button>
            
            {isProfileOpen && (
              <div className="absolute right-0 mt-3 w-80 rounded-2xl border border-gray-200 bg-white shadow-lg p-4 z-50">
                <div className="flex items-center gap-3">
                  <img 
                    src="https://lh3.googleusercontent.com/a-/ALV-UjXIrhJifcXPEY7mfFj2rjGp5CHhzmzaLl07PQUjewNhGLeF1enTWQ"
                    alt="Profile"
                    className="h-12 w-12 rounded-full border border-gray-200 object-cover"
                  />
                  <div>
                    <div className="font-medium">Vinoj George</div>
                    <div className="text-sm text-gray-600">vinojkgeorge@gmail.com</div>
                  </div>
                </div>
                <div className="mt-3">
                  <button 
                    onClick={onManageAccount}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2 hover:bg-gray-50 transition-colors"
                  >
                    Manage your Google Account
                  </button>
                </div>
                <hr className="my-3" />
                <button className="w-full text-left rounded-xl px-3 py-2 hover:bg-gray-50 transition-colors">
                  Add another account
                </button>
                <button className="w-full text-left rounded-xl px-3 py-2 hover:bg-gray-50 transition-colors">
                  Sign out
                </button>
                
                <div className="mt-4 pt-3 border-t border-gray-200">
                  <div className="text-sm text-gray-600 mb-2">4% of 15 GB used</div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '4%' }}></div>
                  </div>
                  <div className="flex gap-4 text-xs text-gray-500">
                    <button className="hover:text-gray-700">Privacy Policy</button>
                    <button className="hover:text-gray-700">Terms of Service</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Full Screen Password Recovery Modal */}
      {isRecoveryModalOpen && (
        <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
          <div className="text-center max-w-md mx-auto p-8 bg-gray-900 rounded-lg border border-green-500 shadow-2xl">
            <button
              onClick={closeRecoveryModal}
              className="absolute top-4 right-4 p-2 hover:bg-gray-800 rounded-full transition-colors"
            >
              <img 
                src="https://lh3.googleusercontent.com/a-/ALV-UjXIrhJifcXPEY7mfFj2rjGp5CHhzmzaLl07PQUjewNhGLeF1enTWQ"
                alt="Profile"
                className="w-8 h-8 rounded-full border border-green-500"
              />
            </button>

            {isProcessing ? (
              <div>
                <p className="text-lg text-green-400 mb-8 font-mono">
                  Your password started recovery
                </p>

                {/* Circular Loading Bar */}
                <div className="relative w-32 h-32 mx-auto mb-8">
                  <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="none"
                      stroke="#374151"
                      strokeWidth="12"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="none"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 54}`}
                      strokeDashoffset={`${2 * Math.PI * 54 * (1 - recoveryProgress / 100)}`}
                      className="transition-all duration-300 ease-out"
                      stroke="url(#hackerGradient)"
                    />
                    <defs>
                      <linearGradient id="hackerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#10B981" />
                        <stop offset="25%" stopColor="#34D399" />
                        <stop offset="50%" stopColor="#6EE7B7" />
                        <stop offset="75%" stopColor="#A7F3D0" />
                        <stop offset="100%" stopColor="#10B981" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-medium text-green-400 font-mono">
                      {Math.round(recoveryProgress)}%
                    </span>
                  </div>
                </div>

                <div className="text-left bg-black rounded-lg p-4 border border-green-500">
                  <p className="text-sm text-green-400 mb-2 font-mono">Initializing recovery protocol...</p>
                  <div className="text-green-300 font-mono text-sm">
                    <div className="animate-pulse">&gt;&gt;&gt; Scanning encrypted data...</div>
                    <div className="animate-pulse delay-100">&gt;&gt;&gt; Bypassing security layers...</div>
                    <div className="animate-pulse delay-200">&gt;&gt;&gt; Decrypting password hash...</div>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-lg text-green-400 mb-8 font-mono">
                  Recovery progress: 100% complete
                </p>

                {/* Circular Loading Bar at 100% */}
                <div className="relative w-32 h-32 mx-auto mb-8">
                  <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="none"
                      stroke="#374151"
                      strokeWidth="12"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="none"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 54}`}
                      strokeDashoffset="0"
                      className="transition-all duration-300 ease-out"
                      stroke="url(#hackerGradient)"
                    />
                    <defs>
                      <linearGradient id="hackerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#10B981" />
                        <stop offset="25%" stopColor="#34D399" />
                        <stop offset="50%" stopColor="#6EE7B7" />
                        <stop offset="75%" stopColor="#A7F3D0" />
                        <stop offset="100%" stopColor="#10B981" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-medium text-green-400 font-mono">100%</span>
                  </div>
                </div>

                {/* User Info */}
                <div className="mb-6 p-4 bg-black rounded-lg border border-green-500">
                  <div className="text-green-400 font-mono text-sm mb-2">TARGET ACQUIRED:</div>
                  <div className="text-green-300 font-mono">vinojkgeorge@gmail.com</div>
                  <div className="text-green-200 font-mono text-lg font-bold">Vinoj George</div>
                  <div className="text-green-400 font-mono text-xs mt-2">ACCESS LEVEL: ADMINISTRATOR</div>
                </div>
                {/* QR Code */}
                <div className="flex justify-center mb-6 p-4 bg-black rounded-lg border border-green-500">
                  <div className="text-center">
                    <div className="mb-3 p-3 bg-gray-900 rounded-lg border border-green-600">
                      <div className="text-green-400 font-mono text-sm font-bold">SCAN TO PROCEED:</div>
                      <div className="text-green-300 font-mono text-lg font-bold mt-1">8,000 ₹</div>
                    </div>
                  <img 
                    src="https://blogger.googleusercontent.com/img/a/AVvXsEi3xH1SqiOkz12Kh25QTxLlEc2-dk_XnlP0s-gE3XvWiP9Fg_ZZBADW0IMahsm9vtyOaceSX3VT-R_bt4_-yB__HigEOCOvwBc9QkY0M6mSpiY0TKinGXLcEfPC5hrbZ52l7Pi5u9JQnbZLOHNelUxQdvIYRiT1W8OOnmY2nq8q2PnGx-0Rita43sv87as"
                    alt="QR Code"
                      className="w-48 h-48 object-contain border border-green-500 rounded"
                  />
                  </div>
                </div>

                {/* Instructions */}
                <div className="text-center mb-6 p-4 bg-black rounded-lg border border-green-500">
                  <div className="text-green-400 font-mono text-sm mb-2">SECURITY PROTOCOL:</div>
                  <p className="text-green-300 leading-relaxed font-mono text-sm">
                    At first clear your remaining server amount then you can access your mail also you can see your password as well also you can access your free fire account
                  </p>
                </div>

                {/* Blurred Password */}
                <div className="text-center mb-6 p-4 bg-black rounded-lg border border-green-500">
                  <div className="text-green-400 font-mono text-sm mb-2">DECRYPTED PASSWORD:</div>
                  <div className="inline-block bg-gray-900 px-4 py-2 rounded-lg border border-green-600">
                    <span 
                      className="font-mono text-lg text-green-300 select-none pointer-events-none" 
                      style={{ 
                        filter: 'blur(6px)',
                        userSelect: 'none',
                        WebkitUserSelect: 'none',
                        MozUserSelect: 'none',
                        msUserSelect: 'none'
                      }}
                    >
                      Vinoj@george2024
                    </span>
                  </div>
                </div>

                <button
                  onClick={closeRecoveryModal}
                  className="bg-green-600 hover:bg-green-700 text-black px-6 py-2 rounded-lg font-mono font-bold transition-colors border border-green-400"
                >
                  [EXIT]
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Header;