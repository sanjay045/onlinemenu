import { useState } from 'react';
import { CreditCard, Loader } from 'lucide-react';

interface PaymentPageProps {
  totalAmount: number;
  onPaymentComplete: (paymentMethod: string, paymentId: string, paymentStatus: string) => void;
}

export default function PaymentPage({ totalAmount, onPaymentComplete }: PaymentPageProps) {
  const [selectedMethod, setSelectedMethod] = useState('upi');
  const [processing, setProcessing] = useState(false);

  // Fake payment method options
  const paymentMethods = [
    { id: 'upi', label: 'UPI', status: 'PAID' },
    { id: 'card', label: 'Card', status: 'PAID' },
    { id: 'cod', label: 'Cash on Delivery', status: 'PENDING' },
    { id: 'later', label: 'Pay Later', status: 'PENDING' },
  ];

  // Generate fake payment ID
  const generatePaymentId = () => {
    return 'PAY' + Math.random().toString(9).substr(2, 9);
  };

  const handlePaymentSubmit = async () => {
    setProcessing(true);

    // Fake payment processing - simulate 1-2 second delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const selectedOption = paymentMethods.find((m) => m.id === selectedMethod);
    const paymentId = generatePaymentId();
    const paymentStatus = selectedOption?.status || 'PENDING';

    // Call callback with payment details
    onPaymentComplete(selectedOption?.label || 'Unknown', paymentId, paymentStatus);

    setProcessing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="flex items-center gap-3 mb-6">
            <CreditCard className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-800">Payment</h1>
          </div>

          <div className="bg-blue-50 rounded-lg p-6 mb-8">
            <p className="text-gray-600 text-sm mb-2">Total Amount to Pay</p>
            <p className="text-4xl font-bold text-blue-600">${totalAmount.toFixed(2)}</p>
            <p className="text-xs text-gray-500 mt-2">
              This is a FAKE payment system for demo purposes only. No real payment processing occurs.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Select Payment Method</h2>
            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <label
                  key={method.id}
                  className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition"
                  style={{
                    borderColor: selectedMethod === method.id ? '#2563eb' : '#e5e7eb',
                    backgroundColor: selectedMethod === method.id ? '#eff6ff' : '#ffffff',
                  }}
                >
                  <input
                    type="radio"
                    name="payment-method"
                    value={method.id}
                    checked={selectedMethod === method.id}
                    onChange={(e) => setSelectedMethod(e.target.value)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="ml-3 flex-1 text-gray-800 font-medium">{method.label}</span>
                  <span
                    className="text-xs font-semibold px-2 py-1 rounded"
                    style={{
                      backgroundColor: method.status === 'PAID' ? '#dcfce7' : '#fed7aa',
                      color: method.status === 'PAID' ? '#166534' : '#92400e',
                    }}
                  >
                    {method.status}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> This is a demo payment system. No actual payment will be processed. All transactions are simulated for testing purposes only.
            </p>
          </div>

          <button
            onClick={handlePaymentSubmit}
            disabled={processing}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {processing ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Processing Payment...
              </>
            ) : (
              `Pay Now - $${totalAmount.toFixed(2)}`
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
