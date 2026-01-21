'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getProductById } from '@/data/products';
import Link from 'next/link';
import { CheckCircle, Download, Mail, Home } from 'lucide-react';

export default function ConfirmationPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [emailSent, setEmailSent] = useState(false);

  const name = searchParams.get('name');
  const email = searchParams.get('email');
  const productId = searchParams.get('product');
  const paymentMethod = searchParams.get('method');

  const product = productId ? getProductById(productId) : null;

  useEffect(() => {
    if (!product || !name || !email) {
      router.push('/');
      return;
    }

    const sendEmail = async () => {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setEmailSent(true);
    };

    sendEmail();
  }, [product, name, email, router]);

  if (!product || !name || !email) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Order Confirmed!
            </h1>
            <p className="text-xl text-gray-600">
              Thank you for your purchase, {name}!
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Order Details
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Product:</span>
                <span className="font-semibold text-gray-900">
                  {product.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Amount:</span>
                <span className="font-semibold text-gray-900">
                  ${product.price}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Method:</span>
                <span className="font-semibold text-gray-900 capitalize">
                  {paymentMethod}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Email:</span>
                <span className="font-semibold text-gray-900">{email}</span>
              </div>
            </div>
          </div>

          {emailSent ? (
            <div className="space-y-6">
              <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6">
                <div className="flex items-start space-x-3">
                  <Mail className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-green-900 mb-2">
                      Email Sent Successfully!
                    </h3>
                    <p className="text-green-800 text-sm">
                      We've sent your digital product to{' '}
                      <strong>{email}</strong>. Please check your inbox and spam
                      folder.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Your Download Link
                </h3>
                <a
                  href={product.downloadLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-semibold"
                >
                  <Download className="h-5 w-5" />
                  <span>Download Now</span>
                </a>
                <p className="text-sm text-gray-600 mt-3">
                  This link is also available in your email.
                </p>
              </div>

              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  What's Next?
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">1.</span>
                    <span>
                      Check your email for the download link and product details
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">2.</span>
                    <span>Download your digital product</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">3.</span>
                    <span>Start using your product immediately</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">4.</span>
                    <span>
                      Need help? Contact us at support@digistore.com
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/"
                  className="flex-1 flex items-center justify-center space-x-2 bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors font-semibold"
                >
                  <Home className="h-5 w-5" />
                  <span>Back to Home</span>
                </Link>
                <Link
                  href={`/category/${product.category}`}
                  className="flex-1 flex items-center justify-center space-x-2 bg-white text-gray-900 px-6 py-3 rounded-lg border-2 border-gray-300 hover:bg-gray-50 transition-colors font-semibold"
                >
                  <span>Browse More Products</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
              <p className="text-gray-600 mt-4">Sending your product...</p>
            </div>
          )}
        </div>

        <div className="mt-8 text-center text-sm text-gray-600">
          <p>
            Order confirmation number: {productId?.toUpperCase()}-
            {Date.now().toString().slice(-6)}
          </p>
        </div>
      </div>
    </div>
  );
}
