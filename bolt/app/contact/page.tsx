import { Mail, MessageCircle, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export const metadata = {
  title: 'Contact - DigiStore',
  description: 'Contactez-nous pour toute question sur nos produits digitaux',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Contactez-nous</h1>
          <p className="text-xl text-gray-600">
            Notre équipe est disponible 24/7 pour répondre à vos questions
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">WhatsApp</h3>
              <p className="text-sm text-gray-600 mb-4">
                Discutez avec notre bot IA intelligent
              </p>
              <a
                href="https://wa.me/237123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-600 hover:text-green-700 font-medium"
              >
                +237 123 456 789
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-sm text-gray-600 mb-4">
                Réponse sous 24h
              </p>
              <a
                href="mailto:contact@digistore.com"
                className="text-orange-600 hover:text-orange-700 font-medium"
              >
                contact@digistore.com
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Localisation</h3>
              <p className="text-sm text-gray-600 mb-4">
                Service client disponible
              </p>
              <span className="text-gray-700 font-medium">
                Cameroun, Yaoundé
              </span>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-6">
              Questions Fréquentes
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">
                  Comment puis-je télécharger mes produits ?
                </h3>
                <p className="text-gray-600">
                  Après votre achat, vous recevrez immédiatement un email avec
                  les liens de téléchargement de vos produits. Les liens sont
                  valables indéfiniment.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">
                  Quels sont les moyens de paiement acceptés ?
                </h3>
                <p className="text-gray-600">
                  Nous acceptons PayPal, les cryptomonnaies (Bitcoin, Ethereum,
                  USDT) et MTN Mobile Money pour votre confort.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">
                  Puis-je obtenir un remboursement ?
                </h3>
                <p className="text-gray-600">
                  En raison de la nature numérique de nos produits, nous
                  n&apos;offrons généralement pas de remboursements. Cependant,
                  contactez-nous si vous rencontrez un problème avec votre
                  achat.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">
                  Comment fonctionne le bot WhatsApp ?
                </h3>
                <p className="text-gray-600">
                  Notre bot IA sur WhatsApp est disponible 24/7 pour répondre à
                  vos questions, vous conseiller sur les produits et vous aider
                  dans votre processus d&apos;achat.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
