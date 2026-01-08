import { CheckCircle, Home, Printer } from 'lucide-react';
import { OrderWithItems } from '../lib/supabase';

interface ReceiptPageProps {
  order: OrderWithItems;
  onBackHome: () => void;
}

export default function ReceiptPage({ order, onBackHome }: ReceiptPageProps) {
  const handlePrint = () => {
    window.print();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getPaymentStatusColor = (status: string) => {
    if (status === 'PAID') {
      return { bg: '#dcfce7', text: '#166534' };
    }
    return { bg: '#fed7aa', text: '#92400e' };
  };

  const statusColor = getPaymentStatusColor(order.payment_status);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Header with success message */}
          <div className="bg-green-600 text-white p-8 text-center">
            <CheckCircle className="w-16 h-16 mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
            <p className="text-green-100">Thank you for your order</p>
          </div>

          {/* Receipt Content */}
          <div className="p-8 print:p-6">
            {/* Order Header */}
            <div className="mb-8 pb-6 border-b-2">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Order ID</p>
                  <p className="text-lg font-mono font-bold text-gray-900">{order.id.slice(0, 12)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Order Date</p>
                  <p className="text-lg font-semibold text-gray-900">{formatDate(order.created_at)}</p>
                </div>
              </div>
            </div>

            {/* Customer Information */}
            <div className="mb-8 pb-6 border-b-2">
              <h2 className="text-sm font-semibold text-gray-600 uppercase mb-3">Customer Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-600">Name</p>
                  <p className="text-lg font-semibold text-gray-900">{order.customer_name}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Email</p>
                  <p className="text-sm text-gray-700 break-all">{order.customer_email}</p>
                </div>
              </div>
            </div>

            {/* Order Items Table */}
            <div className="mb-8 pb-6 border-b-2">
              <h2 className="text-sm font-semibold text-gray-600 uppercase mb-4">Order Items</h2>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left font-semibold text-gray-700 pb-2">Item</th>
                    <th className="text-left font-semibold text-gray-700 pb-2">Category</th>
                    <th className="text-right font-semibold text-gray-700 pb-2">Qty</th>
                    <th className="text-right font-semibold text-gray-700 pb-2">Price</th>
                    <th className="text-right font-semibold text-gray-700 pb-2">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {order.order_items.map((item) => (
                    <tr key={item.id} className="border-b">
                      <td className="py-2 text-gray-800">{item.product_name}</td>
                      <td className="py-2 text-gray-600">{item.category}</td>
                      <td className="py-2 text-right text-gray-800">{item.quantity}</td>
                      <td className="py-2 text-right text-gray-800">
                        ${parseFloat(item.unit_price.toString()).toFixed(2)}
                      </td>
                      <td className="py-2 text-right font-semibold text-gray-900">
                        ${parseFloat(item.subtotal.toString()).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="mb-8 pb-6 border-b-2">
              <div className="flex justify-end mb-3">
                <div className="w-64">
                  <div className="flex justify-between py-2 text-gray-700">
                    <span>Subtotal</span>
                    <span>${parseFloat(order.total_price.toString()).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-2 text-gray-700">
                    <span>Tax</span>
                    <span>$0.00</span>
                  </div>
                  <div className="flex justify-between py-3 border-t-2 text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>${parseFloat(order.total_price.toString()).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="mb-8 pb-6 border-b-2">
              <h2 className="text-sm font-semibold text-gray-600 uppercase mb-4">Payment Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-600">Payment Method</p>
                  <p className="text-lg font-semibold text-gray-900">{order.payment_method}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Payment ID</p>
                  <p className="text-sm font-mono text-gray-700">{order.payment_id}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Payment Status</p>
                  <div className="mt-1">
                    <span
                      className="text-xs font-bold px-3 py-1 rounded-full"
                      style={{ backgroundColor: statusColor.bg, color: statusColor.text }}
                    >
                      {order.payment_status}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Demo Notice */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
              <p className="text-sm text-yellow-800">
                <strong>Demo Notice:</strong> This is a demo payment for project purposes only. No actual payment has been processed. This receipt is for demonstration purposes in an internship/project environment.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 print:hidden">
              <button
                onClick={handlePrint}
                className="flex-1 flex items-center justify-center gap-2 bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                <Printer className="w-5 h-5" />
                Print Receipt
              </button>
              <button
                onClick={onBackHome}
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
              >
                <Home className="w-5 h-5" />
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
