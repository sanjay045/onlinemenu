import { useState, useEffect } from 'react';
import { ShoppingBag, LogOut, ShoppingCart } from 'lucide-react';
import { supabase, Product, OrderWithItems } from '../lib/supabase';
import ProductCard from './ProductCard';
import PaymentPage from './PaymentPage';
import ReceiptPage from './ReceiptPage';

interface CustomerShopProps {
  customer: { id: string; name: string; email: string };
  onLogout: () => void;
}

interface CartItem {
  product: Product;
  quantity: number;
}

export default function CustomerShop({ customer, onLogout }: CustomerShopProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [loading, setLoading] = useState(true);
  const [showCart, setShowCart] = useState(false);
  const [ordering, setOrdering] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<OrderWithItems | null>(null);
  const [showReceipt, setShowReceipt] = useState(false);

  const categories = ['All', 'Pastry', 'Cake', 'Beverage', 'Donut'];

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('category', { ascending: true });

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product: Product, quantity: number) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // Step 1: Create temporary order and proceed to payment
  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    setOrdering(true);

    try {
      const totalPrice = getTotalPrice();

      // Create order with payment fields set to default values
      // These will be updated after payment is completed
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .insert([
          {
            customer_id: customer.id,
            customer_name: customer.name,
            customer_email: customer.email,
            total_price: totalPrice,
            payment_method: 'Pending',
            payment_status: 'PENDING',
            payment_id: null,
          },
        ])
        .select()
        .single();

      if (orderError) throw orderError;

      const orderItems = cart.map((item) => ({
        order_id: orderData.id,
        product_id: item.product.id,
        product_name: item.product.name,
        category: item.product.category,
        quantity: item.quantity,
        unit_price: item.product.price,
        subtotal: item.product.price * item.quantity,
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      // Fetch the complete order with items
      const orderWithItems: OrderWithItems = {
        ...orderData,
        order_items: orderItems,
      };

      setCurrentOrder(orderWithItems);
      setShowPayment(true);
      setShowCart(false);
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to place order. Please try again.');
    } finally {
      setOrdering(false);
    }
  };

  // Step 2: Handle payment completion and update order with payment details
  const handlePaymentComplete = async (
    paymentMethod: string,
    paymentId: string,
    paymentStatus: string
  ) => {
    if (!currentOrder) return;

    try {
      // Update order with payment information
      const { data: updatedOrder, error: updateError } = await supabase
        .from('orders')
        .update({
          payment_method: paymentMethod,
          payment_status: paymentStatus,
          payment_id: paymentId,
        })
        .eq('id', currentOrder.id)
        .select()
        .single();

      if (updateError) throw updateError;

      // Update currentOrder state with new payment details
      setCurrentOrder({
        ...currentOrder,
        payment_method: updatedOrder.payment_method,
        payment_status: updatedOrder.payment_status,
        payment_id: updatedOrder.payment_id,
      });

      setShowPayment(false);
      setShowReceipt(true);
    } catch (error) {
      console.error('Payment update error:', error);
      alert('Failed to process payment. Please try again.');
    }
  };

  // Step 3: Return home from receipt
  const handleReceiptBack = () => {
    setShowReceipt(false);
    setCurrentOrder(null);
    setCart([]);
  };

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading products...</div>
      </div>
    );
  }

  // Show payment page if checkout completed
  if (showPayment && currentOrder) {
    return (
      <PaymentPage
        totalAmount={currentOrder.total_price}
        onPaymentComplete={handlePaymentComplete}
      />
    );
  }

  // Show receipt page after payment
  if (showReceipt && currentOrder) {
    return <ReceiptPage order={currentOrder} onBackHome={handleReceiptBack} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-8 h-8 text-orange-500" />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Sweet Treats Bakery</h1>
                <p className="text-sm text-gray-600">Welcome, {customer.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowCart(!showCart)}
                className="relative bg-orange-500 text-white p-3 rounded-full hover:bg-orange-600 transition"
              >
                <ShoppingCart className="w-5 h-5" />
                {getTotalItems() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {getTotalItems()}
                  </span>
                )}
              </button>
              <button
                onClick={onLogout}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition whitespace-nowrap ${
                selectedCategory === category
                  ? 'bg-orange-500 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
          ))}
        </div>
      </main>

      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end sm:items-center justify-center z-50">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800">Your Cart</h2>
                <button
                  onClick={() => setShowCart(false)}
                  className="text-gray-600 hover:text-gray-800 text-2xl"
                >
                  &times;
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <p className="text-center text-gray-600 py-8">Your cart is empty</p>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg"
                    >
                      <img
                        src={item.product.image_url}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">{item.product.name}</h3>
                        <p className="text-sm text-gray-600">
                          ${item.product.price.toFixed(2)} x {item.quantity}
                        </p>
                        <p className="font-semibold text-orange-500">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                      <button
                        onClick={() => handleRemoveFromCart(item.product.id)}
                        className="text-red-500 hover:text-red-700 font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 border-t bg-gray-50">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xl font-bold text-gray-800">Total:</span>
                <span className="text-2xl font-bold text-orange-500">
                  ${getTotalPrice().toFixed(2)}
                </span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={cart.length === 0 || ordering}
                className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {ordering ? 'Placing Order...' : 'Place Order'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
