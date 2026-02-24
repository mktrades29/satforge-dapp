import React, { useState, useEffect } from 'react';

export default function SatForgeApp() {
  // State Management
  const [walletConnected, setWalletConnected] = useState(false);
  const [formData, setFormData] = useState({ name: '', ticker: '', supply: '' });
  const [status, setStatus] = useState('idle'); // idle, loading, success
  const [txHash, setTxHash] = useState('');

  // Mock FOMO Data
  const recentForges = [
    "PEPE just deployed 69,000,000 tokens",
    "SATOSHI just deployed 21,000,000 tokens",
    "DOGE just deployed 100,000,000,000 tokens",
    "ORDI just deployed 10,000,000 tokens"
  ];

  // Integration Logic: Mock OP_NET Deployment
  const deployOP20Token = async (e) => {
    e.preventDefault();
    if (!walletConnected) {
      alert("Please connect your OP_WALLET first.");
      return;
    }
    
    setStatus('loading');

    // Simulate window.opnet interaction and Bitcoin L1 confirmation delay
    setTimeout(() => {
      const mockHash = "0x" + Array.from({length: 64}, () => 
        Math.floor(Math.random() * 16).toString(16)).join('');
      setTxHash(mockHash);
      setStatus('success');
    }, 3000);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#F7931A] selection:text-black">
      {/* Background Glow Effects */}
      <div className="fixed top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#F7931A]/10 blur-[150px] pointer-events-none"></div>
      
      {/* Header */}
      <header className="flex justify-between items-center p-6 border-b border-white/5 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F7931A] to-yellow-500 flex items-center justify-center text-black font-bold text-xl shadow-[0_0_15px_rgba(247,147,26,0.4)]">
            S
          </div>
          <h1 className="text-2xl font-bold tracking-wider">Sat<span className="text-[#F7931A]">Forge</span></h1>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            OP_NET Testnet
          </div>
          <button 
            onClick={() => setWalletConnected(!walletConnected)}
            className="px-6 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 transition-all font-medium"
          >
            {walletConnected ? '0xbc1q...x89f' : 'Connect OP_WALLET'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto mt-20 px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
            Deploy on Bitcoin L1. <br/> Zero Code.
          </h2>
          <p className="text-gray-400 text-lg">Launch your OP_20 token securely on the premier OP_NET launcher.</p>
        </div>

        {/* Glassmorphism Form Card */}
        <div className="bg-[#111] border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          <form onSubmit={deployOP20Token} className="space-y-6">
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Token Name</label>
              <input 
                type="text" name="name" required
                placeholder="e.g. Satoshi Coin"
                onChange={handleInputChange}
                className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 focus:border-[#F7931A] focus:ring-1 focus:ring-[#F7931A] transition-all outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 ml-1">Ticker / Symbol</label>
                <input 
                  type="text" name="ticker" required maxLength={5}
                  placeholder="e.g. SAT"
                  onChange={handleInputChange}
                  className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 focus:border-[#F7931A] focus:ring-1 focus:ring-[#F7931A] transition-all outline-none uppercase"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 ml-1">Total Supply</label>
                <input 
                  type="number" name="supply" required min={1}
                  placeholder="e.g. 21000000"
                  onChange={handleInputChange}
                  className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 focus:border-[#F7931A] focus:ring-1 focus:ring-[#F7931A] transition-all outline-none"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={status === 'loading'}
              className="w-full py-5 mt-4 bg-gradient-to-r from-[#F7931A] to-[#f5a623] text-black font-extrabold text-lg rounded-xl hover:shadow-[0_0_30px_rgba(247,147,26,0.5)] transition-all transform hover:-translate-y-1 disabled:opacity-50 disabled:transform-none disabled:hover:shadow-none"
            >
              {status === 'loading' ? 'Inscribing to Bitcoin L1...' : 'FORGE TOKEN ON BITCOIN L1'}
            </button>
          </form>
        </div>

        {/* FOMO Ticker */}
        <div className="mt-16 overflow-hidden relative w-full h-8 flex items-center border-y border-white/5 bg-white/5 backdrop-blur-sm rounded-lg">
          <div className="animate-marquee whitespace-nowrap flex gap-16 px-4">
            {recentForges.concat(recentForges).map((text, i) => (
              <span key={i} className="text-sm text-gray-400">
                🚀 <span className="text-white font-medium">{text.split(' ')[0]}</span> {text.substring(text.indexOf(' '))}
              </span>
            ))}
          </div>
        </div>
      </main>

      {/* Success Modal */}
      {status === 'success' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#111] border border-[#F7931A]/30 rounded-2xl p-8 max-w-md w-full text-center shadow-[0_0_50px_rgba(247,147,26,0.2)]">
            <div className="w-20 h-20 mx-auto bg-green-500/10 rounded-full flex items-center justify-center mb-6">
              <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h3 className="text-2xl font-bold mb-2 text-white">Token Forged Successfully!</h3>
            <p className="text-gray-400 mb-6">Your token is now immortalized on Bitcoin L1.</p>
            <div className="bg-black/50 p-4 rounded-lg break-all text-sm text-[#F7931A] mb-6 font-mono border border-white/5">
              {txHash}
            </div>
            <button 
              onClick={() => {setStatus('idle'); setFormData({name:'', ticker:'', supply:''});}}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg font-medium w-full transition-all"
            >
              Forge Another Token
            </button>
          </div>
        </div>
      )}
    </div>
  );
}