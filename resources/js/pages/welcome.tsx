import React from 'react';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AppShell } from '@/components/app-shell';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';

interface Product {
    id: number;
    name: string;
    slug: string;
    price: number;
    sale_price?: number;
    images?: string[];
    brand?: string;
    category: {
        name: string;
        slug: string;
    };
}

interface Category {
    id: number;
    name: string;
    slug: string;
    image?: string;
}

interface Props {
    featuredProducts: Product[];
    categories: Category[];
    [key: string]: unknown;
}

export default function Welcome({ featuredProducts = [], categories = [] }: Props) {
    const formatPrice = (price: number) => {
        return `$${price.toFixed(2)}`;
    };

    return (
        <AppShell>
            <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
                {/* Hero Section */}
                <section className="relative py-20 px-4 text-center bg-gradient-to-r from-slate-900 to-slate-700 text-white">
                    <div className="container mx-auto">
                        <div className="max-w-4xl mx-auto">
                            <h1 className="text-5xl md:text-6xl font-bold mb-6">
                                ⌚ Premium Watch Collection
                            </h1>
                            <p className="text-xl md:text-2xl mb-8 text-slate-200">
                                Discover luxury timepieces that define elegance and precision
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link href="/products">
                                    <Button size="lg" className="text-lg px-8 py-3">
                                        Shop Now
                                    </Button>
                                </Link>
                                <Link href="/auth/register">
                                    <Button variant="outline" size="lg" className="text-lg px-8 py-3 bg-white text-slate-900 hover:bg-slate-100">
                                        Create Account
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-16 px-4">
                    <div className="container mx-auto">
                        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Eye className="w-8 h-8 text-blue-600" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">🔍 Watch Preview</h3>
                                <p className="text-slate-600">Virtual try-on technology to see how watches look on your wrist</p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <ShoppingCart className="w-8 h-8 text-green-600" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">🛒 Smart Shopping</h3>
                                <p className="text-slate-600">Seamless cart experience with wishlist and order tracking</p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Star className="w-8 h-8 text-purple-600" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">⭐ Customer Reviews</h3>
                                <p className="text-slate-600">Read authentic reviews from verified buyers</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Categories Section */}
                {categories.length > 0 && (
                    <section className="py-16 px-4 bg-slate-50">
                        <div className="container mx-auto">
                            <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                                {categories.map((category) => (
                                    <Link
                                        key={category.id}
                                        href={`/products?category=${category.slug}`}
                                        className="group"
                                    >
                                        <Card className="text-center hover:shadow-lg transition-shadow">
                                            <CardContent className="p-6">
                                                <div className="w-16 h-16 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full mx-auto mb-3 flex items-center justify-center group-hover:from-blue-200 group-hover:to-blue-300 transition-colors">
                                                    <span className="text-2xl">⌚</span>
                                                </div>
                                                <h3 className="font-semibold text-sm">{category.name}</h3>
                                            </CardContent>
                                        </Card>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* Featured Products Section */}
                {featuredProducts.length > 0 && (
                    <section className="py-16 px-4">
                        <div className="container mx-auto">
                            <div className="text-center mb-12">
                                <h2 className="text-3xl font-bold mb-4">Featured Watches</h2>
                                <p className="text-slate-600 max-w-2xl mx-auto">
                                    Handpicked selection of our most popular and premium timepieces
                                </p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {featuredProducts.map((product) => (
                                    <Card key={product.id} className="group hover:shadow-lg transition-shadow">
                                        <CardHeader className="p-0">
                                            <div className="relative aspect-square bg-gradient-to-br from-slate-100 to-slate-200 rounded-t-lg overflow-hidden">
                                                {product.images && product.images[0] ? (
                                                    <img
                                                        src={product.images[0]}
                                                        alt={product.name}
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <span className="text-6xl">⌚</span>
                                                    </div>
                                                )}
                                                {product.sale_price && (
                                                    <Badge className="absolute top-2 left-2 bg-red-500">
                                                        Sale
                                                    </Badge>
                                                )}
                                                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <Button size="icon" variant="secondary" className="h-8 w-8">
                                                        <Heart className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="p-4">
                                            <div className="space-y-2">
                                                <div className="text-sm text-slate-500">
                                                    {product.brand} • {product.category.name}
                                                </div>
                                                <CardTitle className="text-lg leading-tight">{product.name}</CardTitle>
                                                <div className="flex items-center gap-2">
                                                    {product.sale_price ? (
                                                        <>
                                                            <span className="text-lg font-bold text-red-600">
                                                                {formatPrice(product.sale_price)}
                                                            </span>
                                                            <span className="text-sm text-slate-500 line-through">
                                                                {formatPrice(product.price)}
                                                            </span>
                                                        </>
                                                    ) : (
                                                        <span className="text-lg font-bold">
                                                            {formatPrice(product.price)}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </CardContent>
                                        <CardFooter className="p-4 pt-0 flex gap-2">
                                            <Link href={`/products/${product.slug}`} className="flex-1">
                                                <Button className="w-full">
                                                    View Details
                                                </Button>
                                            </Link>
                                        </CardFooter>
                                    </Card>
                                ))}
                            </div>
                            <div className="text-center mt-8">
                                <Link href="/products">
                                    <Button variant="outline" size="lg">
                                        View All Products
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </section>
                )}

                {/* CTA Section */}
                <section className="py-16 px-4 bg-slate-900 text-white">
                    <div className="container mx-auto text-center">
                        <h2 className="text-3xl font-bold mb-4">Ready to Find Your Perfect Watch?</h2>
                        <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                            Join thousands of customers who trust us for their luxury timepiece needs
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/auth/register">
                                <Button size="lg" className="text-lg px-8 py-3">
                                    Sign Up Free
                                </Button>
                            </Link>
                            <Link href="/auth/login">
                                <Button variant="outline" size="lg" className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-slate-900">
                                    Sign In
                                </Button>
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </AppShell>
    );
}