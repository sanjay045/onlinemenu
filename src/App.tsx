import { useState } from 'react';
import CustomerLogin from './components/CustomerLogin';
import OwnerLogin from './components/OwnerLogin';
import CustomerShop from './components/CustomerShop';
import OwnerDashboard from './components/OwnerDashboard';

type Page = 'home' | 'customer-login' | 'owner-login' | 'customer-shop' | 'owner-dashboard';

interface Customer {
  id: string;
  name: string;
  email: string;
}

interface Owner {
  name: string;
  email: string;
}

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [owner, setOwner] = useState<boolean>(false);

  const handleCustomerLogin = (customerData: Customer) => {
    setCustomer(customerData);
    setCurrentPage('customer-shop');
  };

  const handleOwnerLogin = () => {
    setOwner(true);
    setCurrentPage('owner-dashboard');
  };

  const handleCustomerLogout = () => {
    setCustomer(null);
    setCurrentPage('home');
  };

  const handleOwnerLogout = () => {
    setOwner(false);
    setCurrentPage('home');
  };

  if (currentPage === 'customer-login') {
    return <CustomerLogin onLogin={handleCustomerLogin} />;
  }

  if (currentPage === 'owner-login') {
    return <OwnerLogin onLogin={handleOwnerLogin} />;
  }

  if (currentPage === 'customer-shop' && customer) {
    return <CustomerShop customer={customer} onLogout={handleCustomerLogout} />;
  }

  if (currentPage === 'owner-dashboard' && owner) {
    return <OwnerDashboard onLogout={handleOwnerLogout} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-amber-50 to-yellow-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">Sweet Treats Bakery</h1>
          <p className="text-xl text-gray-600">Freshly baked goods delivered to your door</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition">
            <div className="text-center">
              <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-10 h-10 text-orange-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Customer</h2>
              <p className="text-gray-600 mb-6">Browse our delicious products and place your order</p>
              <button
                onClick={() => setCurrentPage('customer-login')}
                className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
              >
                Shop Now
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition">
            <div className="text-center">
              <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-10 h-10 text-slate-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Owner</h2>
              <p className="text-gray-600 mb-6">View orders and manage your bakery business</p>
              <button
                onClick={() => setCurrentPage('owner-login')}
                className="w-full bg-slate-700 text-white py-3 rounded-lg font-semibold hover:bg-slate-800 transition"
              >
                Access Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
