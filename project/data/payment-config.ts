export const paymentMethods = {
  paypal: {
    email: 'payments@digistore.com',
    name: 'PayPal',
  },
  crypto: {
    name: 'Cryptocurrency',
    wallets: {
      usdt: 'TRC20: TXYZabcd1234567890USDT',
      btc: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
      eth: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb0',
    },
    qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=crypto-payment',
  },
  momo: {
    name: 'MTN Mobile Money',
    phoneNumber: '+237 670 123 456',
    accountName: 'DigiStore Sales',
  },
};

export type PaymentMethod = 'paypal' | 'crypto' | 'momo';
