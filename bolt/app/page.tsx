import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle, Star, Zap } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { ProductCard } from '@/components/product-card';
import { Button } from '@/components/ui/button';

export const revalidate = 60;

export default async function Home() {
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .order('name');

  const { data: featuredProducts } = await supabase
    .from('products')
    .select('*')
    .eq('is_featured', true)
    .limit(6);

  return (
    <div className="flex flex-col">
      <section className="relative bg-gradient-to-br from-orange-50 via-white to-red-50 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.5))] -z-10" />
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 bg-orange-100 px-4 py-2 rounded-full">
                <Zap className="h-4 w-4 text-orange-600" />
                <span className="text-sm font-medium text-orange-600">
                  Téléchargement instantané
                </span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Produits Digitaux
                <span className="block bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  Premium
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Découvrez notre collection de produits digitaux de qualité
                professionnelle. Ebooks, logos, flyers et mockups prêts à
                utiliser.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-orange-600 hover:bg-orange-700 text-lg"
                >
                  <Link href="#categories">
                    Explorer maintenant
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-lg">
                  <Link href="/contact">Contactez-nous</Link>
                </Button>
              </div>
              <div className="flex items-center space-x-8 pt-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-600">
                    Qualité garantie
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-600">
                    Support 24/7
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-600">
                    Paiement sécurisé
                  </span>
                </div>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Digital Products"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-xl">
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                </div>
                <p className="text-sm font-medium mt-2">
                  500+ clients satisfaits
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Nos Catégories</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explorez notre sélection de produits digitaux premium dans
              différentes catégories
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories?.map((category) => (
              <Link
                key={category.id}
                href={`/category/${category.slug}`}
                className="group"
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                  <Image
                    src={category.image_url}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {category.name}
                    </h3>
                    <p className="text-sm text-white/80">
                      {category.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {featuredProducts && featuredProducts.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Produits Populaires</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Découvrez nos produits les plus appréciés par nos clients
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-gradient-to-br from-orange-600 to-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Pourquoi choisir DigiStore ?
          </h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white/10 backdrop-blur rounded-xl p-8">
              <div className="h-16 w-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">
                Qualité Premium
              </h3>
              <p className="text-white/80">
                Tous nos produits sont soigneusement sélectionnés pour garantir
                la meilleure qualité
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-8">
              <div className="h-16 w-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">
                Livraison Instantanée
              </h3>
              <p className="text-white/80">
                Recevez vos produits immédiatement après le paiement, sans
                délai d&apos;attente
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-8">
              <div className="h-16 w-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Support Dédié</h3>
              <p className="text-white/80">
                Notre équipe est disponible 24/7 pour répondre à toutes vos
                questions
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Prêt à commencer ?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Rejoignez des centaines de clients satisfaits et accédez à nos
              produits digitaux premium dès maintenant
            </p>
            <Button
              asChild
              size="lg"
              className="bg-orange-600 hover:bg-orange-700 text-lg"
            >
              <Link href="#categories">
                Découvrir les produits
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
