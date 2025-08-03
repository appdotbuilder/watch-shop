import React from 'react';
import { Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AppShell } from '@/components/app-shell';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';

interface Product {
    id: number;
    name: string;
    slug: string;
    price: number;
    sale_price?: number;
    images?: string[];
    brand?: string;
    stock_quantity: number;
    category: {
        name: string;
        slug: string;
    };
}

interface WishlistItem {
    id: number;
    product: Product;
    created_at: string;
}

interface Props {
    wishlistItems: WishlistItem[];
    [key: string]: unknown;
}

export default function WishlistIndex({ wishlistItems }: Props) {
    const formatPrice = (price: number) => {
        return `$${price.toFixed(2)}`;
    };

    const removeFromWishlist = (wishlistId: number) => {
        router.delete(`/wishlist/${wishlistId}`, {
            preserveScroll: true,
        });
    };

    const addToCart = (productId: number) => {
        router.post('/cart', {
            product_id: productId,
            quantity: 1
        }, {
            preserveScroll: true,
        });
    };

    if (wishlistItems.length === 0) {
        return (
            <AppShell>
                <div className="container mx-auto px-4 py-8">
                    <div className="text-center py-16">
                        <div className="text-8xl mb-6">💝</div>
                        <h1 className="text-3xl font-bold mb-4">Your wishlist is empty</h1>
                        <p className="text-slate-600 mb-8">
                            Save your favorite watches to your wishlist so you can easily find them later.
                        </p>
                        <Link href="/products">
                            <Button size="lg">
                                <Heart className="h-4 w-4 mr-2" />
                                Browse Products
                            </Button>
                        </Link>
                    </div>
                </div>
            </AppShell>
        );
    }

    return (
        <AppShell>
            <div className="container mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold">💝 My Wishlist</h1>
                        <p className="text-slate-600 mt-2">
                            {wishlistItems.length} item{wishlistItems.length !== 1 ? 's' : ''} saved
                        </p>
                    </div>
                    <Link href="/products">
                        <Button variant="outline">
                            Continue Shopping
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {wishlistItems.map((item) => (
                        <Card key={item.id} className="group hover:shadow-lg transition-shadow">
                            <CardHeader className="p-0">
                                <div className="relative aspect-square bg-gradient-to-br from-slate-100 to-slate-200 rounded-t-lg overflow-hidden">
                                    {item.product.images && item.product.images[0] ? (
                                        <img
                                            src={item.product.images[0]}
                                            alt={item.product.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <span className="text-6xl">⌚</span>
                                        </div>
                                    )}
                                    {item.product.sale_price && (
                                        <Badge className="absolute top-2 left-2 bg-red-500">
                                            Sale
                                        </Badge>
                                    )}
                                    {item.product.stock_quantity === 0 && (
                                        <Badge className="absolute top-2 left-2 bg-gray-500">
                                            Out of Stock
                                        </Badge>
                                    )}
                                    <div className="absolute top-2 right-2">
                                        <Button
                                            size="icon"
                                            variant="secondary"
                                            className="h-8 w-8 text-red-500 hover:text-red-700"
                                            onClick={() => removeFromWishlist(item.id)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="p-4">
                                <div className="space-y-2">
                                    <div className="text-sm text-slate-500">
                                        {item.product.brand} • {item.product.category.name}
                                    </div>
                                    <Link href={`/products/${item.product.slug}`}>
                                        <CardTitle className="text-lg leading-tight hover:text-blue-600 transition-colors">
                                            {item.product.name}
                                        </CardTitle>
                                    </Link>
                                    <div className="flex items-center gap-2">
                                        {item.product.sale_price ? (
                                            <>
                                                <span className="text-lg font-bold text-red-600">
                                                    {formatPrice(item.product.sale_price)}
                                                </span>
                                                <span className="text-sm text-slate-500 line-through">
                                                    {formatPrice(item.product.price)}
                                                </span>
                                            </>
                                        ) : (
                                            <span className="text-lg font-bold">
                                                {formatPrice(item.product.price)}
                                            </span>
                                        )}
                                    </div>
                                    {item.product.stock_quantity > 0 && item.product.stock_quantity < 5 && (
                                        <p className="text-sm text-orange-600">
                                            Only {item.product.stock_quantity} left!
                                        </p>
                                    )}
                                    <p className="text-xs text-slate-500">
                                        Added {new Date(item.created_at).toLocaleDateString()}
                                    </p>
                                </div>
                            </CardContent>
                            <CardFooter className="p-4 pt-0 flex gap-2">
                                <Link href={`/products/${item.product.slug}`} className="flex-1">
                                    <Button variant="outline" className="w-full">
                                        View Details
                                    </Button>
                                </Link>
                                <Button
                                    onClick={() => addToCart(item.product.id)}
                                    disabled={item.product.stock_quantity === 0}
                                    className="flex-1"
                                >
                                    <ShoppingCart className="h-4 w-4 mr-2" />
                                    {item.product.stock_quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>

                {/* Continue Shopping */}
                <div className="text-center mt-12">
                    <p className="text-slate-600 mb-4">Looking for more amazing watches?</p>
                    <Link href="/products">
                        <Button size="lg">
                            Browse More Products
                        </Button>
                    </Link>
                </div>
            </div>
        </AppShell>
    );
}