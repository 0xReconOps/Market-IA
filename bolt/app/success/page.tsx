'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Download, Home } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order');
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    if (orderId) {
      supabase
        .from('orders')
        .select('*')
        .eq('id', orderId)
        .maybeSingle()
        .then(({ data }) => setOrder(data));
    }
  }, [orderId]);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card>
          <CardContent className="p-12 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>

            <h1 className="text-4xl font-bold mb-4">Commande confirmée!</h1>
            <p className="text-xl text-gray-600 mb-8">
              Merci pour votre achat. Votre commande a été créée avec succès.
            </p>

            {order && (
              <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
                <h2 className="font-semibold mb-4">Détails de la commande</h2>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Numéro de commande:</span>
                    <span className="font-mono">{order.id.slice(0, 8)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Email:</span>
                    <span>{order.customer_email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total:</span>
                    <span className="font-bold">
                      {order.total_amount.toFixed(2)} €
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Méthode de paiement:</span>
                    <span className="capitalize">{order.payment_method}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
              <div className="flex items-start space-x-3">
                <Download className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-left">
                  <h3 className="font-semibold text-blue-900 mb-2">
                    Prochaines étapes
                  </h3>
                  <p className="text-sm text-blue-800">
                    Un email de confirmation a été envoyé à votre adresse avec
                    les liens de téléchargement de vos produits. Si vous ne
                    recevez pas l&apos;email dans les prochaines minutes, veuillez
                    vérifier votre dossier spam ou contactez notre support.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-orange-600 hover:bg-orange-700"
              >
                <Link href="/">
                  <Home className="mr-2 h-5 w-5" />
                  Retour à l&apos;accueil
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-2">
            Une question ? Notre équipe est là pour vous aider
          </p>
          <Button asChild variant="link">
            <a
              href="https://wa.me/237123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600"
            >
              Contactez-nous sur WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
