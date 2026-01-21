'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { getProductById } from '@/data/products';
import { paymentMethods, PaymentMethod } from '@/data/payment-config';
import Image from 'next/image';
import { CheckCircle, Copy, CreditCard, Bitcoin, Smartphone } from 'lucide-react';

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const productId = searchParams.get('product');
  const product = productId ? getProductById(productId) : null;

  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(
    null
  );
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
  });

  useEffect(() => {
    if (!product) {
      router.push('/');
    }
  }, [product, router]);

  if (!product) {
    return null;
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const handleConfirmPayment = () => {
    if (!formData.fullName || !formData.email) {
      alert('Please fill in all fields');
      return;
    }
    setShowConfirmation(true);
  };

  const handleSubmitOrder = () => {
    router.push(
      `/confirmation?name=${encodeURIComponent(
        formData.fullName
      )}&email=${encodeURIComponent(formData.email)}&product=${product.id}&method=${selectedMethod}`
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
          Complete Your Purchase
        </h1>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center space-x-4">
            <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-grow">
              <h2 className="text-xl font-semibold text-gray-900">
                {product.name}
              </h2>
              <p className="text-gray-600">{product.description}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-orange-600">
                ${product.price}
              </div>
            </div>
          </div>
        </div>

        {!showConfirmation ? (
          <>
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Select Payment Method
              </h2>

              <div className="space-y-4">
                <button
                  onClick={() => setSelectedMethod('paypal')}
                  className={`w-full p-6 rounded-lg border-2 transition-all ${
                    selectedMethod === 'paypal'
                      ? 'border-orange-600 bg-orange-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <CreditCard className="h-8 w-8 text-blue-600" />
                    <div className="text-left">
                      <div className="font-semibold text-lg">PayPal</div>
                      <div className="text-sm text-gray-600">
                        Pay with PayPal
                      </div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setSelectedMethod('crypto')}
                  className={`w-full p-6 rounded-lg border-2 transition-all ${
                    selectedMethod === 'crypto'
                      ? 'border-orange-600 bg-orange-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <Bitcoin className="h-8 w-8 text-orange-500" />
                    <div className="text-left">
                      <div className="font-semibold text-lg">Cryptocurrency</div>
                      <div className="text-sm text-gray-600">
                        Pay with USDT, BTC, or ETH
                      </div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setSelectedMethod('momo')}
                  className={`w-full p-6 rounded-lg border-2 transition-all ${
                    selectedMethod === 'momo'
                      ? 'border-orange-600 bg-orange-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <Smartphone className="h-8 w-8 text-yellow-600" />
                    <div className="text-left">
                      <div className="font-semibold text-lg">MTN Mobile Money</div>
                      <div className="text-sm text-gray-600">
                        Pay with MTN MoMo
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {selectedMethod && (
              <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  Payment Details
                </h3>

                {selectedMethod === 'paypal' && (
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-6 rounded-lg">
                      <div className="text-sm font-semibold text-gray-700 mb-2">
                        PayPal Email Address
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-lg font-mono">
                          {paymentMethods.paypal.email}
                        </div>
                        <button
                          onClick={() =>
                            copyToClipboard(paymentMethods.paypal.email)
                          }
                          className="text-blue-600 hover:text-blue-700"
                        >
                          <Copy className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">
                      Send ${product.price} to the PayPal email above and click
                      "I have paid" below.
                    </p>
                  </div>
                )}

                {selectedMethod === 'crypto' && (
                  <div className="space-y-6">
                    <div className="flex justify-center mb-4">
                      <Image
                        src={paymentMethods.crypto.qrCode}
                        alt="QR Code"
                        width={200}
                        height={200}
                        className="rounded-lg"
                      />
                    </div>
                    <div className="space-y-4">
                      <div className="bg-orange-50 p-4 rounded-lg">
                        <div className="text-sm font-semibold text-gray-700 mb-2">
                          USDT (TRC20)
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-mono break-all mr-2">
                            {paymentMethods.crypto.wallets.usdt}
                          </div>
                          <button
                            onClick={() =>
                              copyToClipboard(paymentMethods.crypto.wallets.usdt)
                            }
                            className="text-orange-600 hover:text-orange-700"
                          >
                            <Copy className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                      <div className="bg-orange-50 p-4 rounded-lg">
                        <div className="text-sm font-semibold text-gray-700 mb-2">
                          Bitcoin (BTC)
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-mono break-all mr-2">
                            {paymentMethods.crypto.wallets.btc}
                          </div>
                          <button
                            onClick={() =>
                              copyToClipboard(paymentMethods.crypto.wallets.btc)
                            }
                            className="text-orange-600 hover:text-orange-700"
                          >
                            <Copy className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                      <div className="bg-orange-50 p-4 rounded-lg">
                        <div className="text-sm font-semibold text-gray-700 mb-2">
                          Ethereum (ETH)
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-mono break-all mr-2">
                            {paymentMethods.crypto.wallets.eth}
                          </div>
                          <button
                            onClick={() =>
                              copyToClipboard(paymentMethods.crypto.wallets.eth)
                            }
                            className="text-orange-600 hover:text-orange-700"
                          >
                            <Copy className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {selectedMethod === 'momo' && (
                  <div className="space-y-4">
                    <div className="bg-yellow-50 p-6 rounded-lg space-y-3">
                      <div>
                        <div className="text-sm font-semibold text-gray-700 mb-1">
                          Phone Number
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-lg font-mono">
                            {paymentMethods.momo.phoneNumber}
                          </div>
                          <button
                            onClick={() =>
                              copyToClipboard(paymentMethods.momo.phoneNumber)
                            }
                            className="text-yellow-600 hover:text-yellow-700"
                          >
                            <Copy className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-700 mb-1">
                          Account Name
                        </div>
                        <div className="text-lg">
                          {paymentMethods.momo.accountName}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">
                      Send ${product.price} to the MTN MoMo number above and
                      click "I have paid" below.
                    </p>
                  </div>
                )}

                <button
                  onClick={handleConfirmPayment}
                  className="w-full mt-6 bg-orange-600 text-white px-8 py-4 rounded-lg hover:bg-orange-700 transition-colors font-semibold text-lg flex items-center justify-center space-x-2"
                >
                  <CheckCircle className="h-5 w-5" />
                  <span>I have paid</span>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Confirm Your Details
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 focus:border-transparent"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 focus:border-transparent"
                  placeholder="Enter your email address"
                />
              </div>
              <p className="text-sm text-gray-600">
                We'll send your digital product to this email address.
              </p>
              <button
                onClick={handleSubmitOrder}
                className="w-full bg-orange-600 text-white px-8 py-4 rounded-lg hover:bg-orange-700 transition-colors font-semibold text-lg"
              >
                Complete Order
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
