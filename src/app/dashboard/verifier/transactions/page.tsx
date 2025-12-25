'use client';
import { useState, useEffect } from 'react';

export default function VerifierTransactions() {
  const [sendAmount, setSendAmount] = useState('');
  const [recipientAddress, setRecipientAddress] = useState('');
  const [purpose, setPurpose] = useState('');
  const [gasEstimate, setGasEstimate] = useState('0.025');
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [balance] = useState(45000);

  useEffect(() => {
    // Mock recent transactions
    setRecentTransactions([
      { id: '001', type: 'Sent', recipient: '0x1234...5678', amount: '500', fee: '0.025', date: '2024-09-15', status: 'completed' },
      { id: '002', type: 'Received', sender: '0x9876...5432', amount: '750', fee: '0.020', date: '2024-09-14', status: 'completed' },
      { id: '003', type: 'Sent', recipient: '0x4567...8901', amount: '250', fee: '0.022', date: '2024-09-13', status: 'completed' },
      { id: '004', type: 'Received', sender: 'Contract', amount: '600', fee: '0.015', date: '2024-09-12', status: 'completed' },
    ]);
  }, []);

  const handleSendTokens = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate transaction
    setTimeout(() => {
      alert('Tokens sent successfully!');
      setSendAmount('');
      setRecipientAddress('');
      setPurpose('');
      setLoading(false);
      
      // Add to recent transactions
      const newTransaction = {
        id: String(recentTransactions.length + 1).padStart(3, '0'),
        type: 'Sent',
        recipient: recipientAddress.substring(0, 6) + '...' + recipientAddress.substring(recipientAddress.length - 4),
        amount: sendAmount,
        fee: gasEstimate,
        date: new Date().toISOString().split('T')[0],
        status: 'completed'
      };
      setRecentTransactions([newTransaction, ...recentTransactions]);
    }, 2000);
  };

  const handleMaxAmount = () => {
    setSendAmount(String(balance - 1)); // Leave 1 token for gas
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
            <p className="text-gray-600 mt-1">Send tokens and view transaction history</p>
          </div>
          <div className="text-sm text-gray-500">
            Current Balance: <span className="font-semibold text-gray-900">{balance.toLocaleString()}</span> tokens
          </div>
        </div>
      </div>
        
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Send Tokens Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Send Tokens</h2>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
                <div className="w-16 h-16 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-1">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="w-2 h-2 bg-gray-400 rounded-sm"></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSendTokens} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Recipient Address
                </label>
                <input
                  type="text"
                  value={recipientAddress}
                  onChange={(e) => setRecipientAddress(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="0x1234567890abcdef..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount (Tokens)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={sendAmount}
                    onChange={(e) => setSendAmount(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-16 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="Enter amount"
                    min="1"
                    max={balance - 1}
                    required
                  />
                  <button
                    type="button"
                    onClick={handleMaxAmount}
                    className="absolute right-2 top-2 bg-teal-600 text-white px-3 py-1 rounded-md text-sm hover:bg-teal-700"
                  >
                    Max
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Purpose/Note (Optional)
                </label>
                <input
                  type="text"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="Payment for services, etc."
                />
              </div>

              {/* Gas Fee Estimate */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Estimated Gas Fee:</span>
                  <span className="text-sm font-medium text-gray-900">{gasEstimate} ETH</span>
                </div>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-sm text-gray-600">Network:</span>
                  <span className="text-sm text-gray-900">Ethereum Sepolia</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !recipientAddress || !sendAmount}
                className="w-full bg-teal-600 text-white py-3 px-6 rounded-lg font-medium text-lg hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Sending Tokens...
                  </div>
                ) : (
                  'Send Tokens'
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Balance and Recent Transactions */}
        <div className="space-y-6">
          {/* Balance Card */}
          <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium">Total available balance:</h3>
              <div className="bg-teal-800 bg-opacity-50 p-2 rounded-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
            </div>
            <div className="text-3xl font-bold mb-4">{balance.toLocaleString()} tokens</div>
            
            <div className="mt-4 pt-4 border-t border-teal-600 border-opacity-50">
              <div className="flex space-x-2">
                <button className="flex-1 bg-white bg-opacity-20 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-opacity-30 transition-colors">
                  Quick Action
                </button>
                <button className="flex-1 bg-white bg-opacity-20 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-opacity-30 transition-colors">
                  Quick Action
                </button>
              </div>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Transactions</h3>
            
            <div className="space-y-3">
              {recentTransactions.slice(0, 5).map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      transaction.type === 'Sent' ? 'bg-red-100' : 'bg-green-100'
                    }`}>
                      <svg className={`w-4 h-4 ${
                        transaction.type === 'Sent' ? 'text-red-600' : 'text-green-600'
                      }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {transaction.type === 'Sent' ? (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                        ) : (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
                        )}
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900">
                        {transaction.id}
                      </div>
                      <div className="text-xs text-gray-500 truncate">
                        {transaction.recipient || transaction.sender}
                      </div>
                      <div className="text-xs text-gray-400">
                        {transaction.amount}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-medium ${
                      transaction.type === 'Sent' ? 'text-red-600' : 'text-green-600'
                    }`}>
                      {transaction.fee}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
