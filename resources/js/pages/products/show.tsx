import React, { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

import { AppShell } from '@/components/app-shell';
import { Heart, ShoppingCart, Star, ArrowLeft, Eye } from 'lucide-react';

interface Review {
    id: number;
    rating: number;
    title?: string;
    comment?: string;
    is_verified_purchase: boolean;
    created_at: string;
    user: {
        name: string;
    };
}

interface Product {
    id: number;
    name: string;
    slug: string;
    description: string;
    short_description?: string;
    price: number;
    sale_price?: number;
    images?: string[];
    specifications?: Record<string, string>;
    brand?: string;
    stock_quantity: number;
    category: {
        name: string;
        slug: string;
    };
    reviews: Review[];
}

interface Props {
    product: Product;
    relatedProducts: Product[];
    [key: string]: unknown;
}

export default function ProductShow({ product, relatedProducts }: Props) {
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);
    const [showPreview, setShowPreview] = useState(false);

    const formatPrice = (price: number) => {
        return `$${price.toFixed(2)}`;
    };

    const currentPrice = product.sale_price || product.price;
    const discount = product.sale_price ? Math.round(((product.price - product.sale_price) / product.price) * 100) : 0;

    const averageRating = product.reviews.length > 0 
        ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length 
        : 0;

    const handleAddToCart = () => {
        router.post('/cart', {
            product_id: product.id,
            quantity: quantity
        }, {
            preserveScroll: true,
        });
    };

    const handleAddToWishlist = () => {
        router.post('/wishlist', {
            product_id: product.id
        }, {
            preserveScroll: true,
        });
    };

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, i) => (
            <Star
                key={i}
                className={`h-4 w-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
            />
        ));
    };

    return (
        <AppShell>
            <div className="container mx-auto px-4 py-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 mb-6 text-sm text-slate-600">
                    <Link href="/" className="hover:text-slate-900">Home</Link>
                    <span>/</span>
                    <Link href="/products" className="hover:text-slate-900">Products</Link>
                    <span>/</span>
                    <Link href={`/products?category=${product.category.slug}`} className="hover:text-slate-900">
                        {product.category.name}
                    </Link>
                    <span>/</span>
                    <span className="text-slate-900 font-medium">{product.name}</span>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 mb-12">
                    {/* Product Images */}
                    <div className="space-y-4">
                        <div className="relative aspect-square bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg overflow-hidden">
                            {product.images && product.images[selectedImage] ? (
                                <img
                                    src={product.images[selectedImage]}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <span className="text-8xl">⌚</span>
                                </div>
                            )}
                            {product.sale_price && discount > 0 && (
                                <Badge className="absolute top-4 left-4 bg-red-500 text-white">
                                    {discount}% OFF
                                </Badge>
                            )}
                        </div>

                        {/* Image Thumbnails */}
                        {product.images && product.images.length > 1 && (
                            <div className="flex gap-2">
                                {product.images.map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(index)}
                                        className={`aspect-square w-20 rounded-lg overflow-hidden border-2 ${
                                            selectedImage === index ? 'border-blue-500' : 'border-gray-200'
                                        }`}
                                    >
                                        <img
                                            src={image}
                                            alt={`${product.name} ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Watch Preview Button */}
                        <Button 
                            variant="outline" 
                            className="w-full"
                            onClick={() => setShowPreview(!showPreview)}
                        >
                            <Eye className="h-4 w-4 mr-2" />
                            {showPreview ? 'Hide Preview' : 'Try Virtual Preview'}
                        </Button>

                        {showPreview && (
                            <Card className="p-4 bg-blue-50 border-blue-200">
                                <div className="text-center">
                                    <div className="text-4xl mb-2">🤚⌚</div>
                                    <p className="text-sm text-blue-700">
                                        Virtual preview: Imagine this beautiful {product.name} on your wrist!
                                    </p>
                                </div>
                            </Card>
                        )}
                    </div>

                    {/* Product Details */}
                    <div className="space-y-6">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                {product.brand && (
                                    <Badge variant="secondary">{product.brand}</Badge>
                                )}
                                <Badge variant="outline">{product.category.name}</Badge>
                            </div>
                            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
                            
                            {/* Reviews */}
                            {product.reviews.length > 0 && (
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="flex">
                                        {renderStars(Math.round(averageRating))}
                                    </div>
                                    <span className="text-sm text-slate-600">
                                        {averageRating.toFixed(1)} ({product.reviews.length} reviews)
                                    </span>
                                </div>
                            )}

                            {/* Price */}
                            <div className="flex items-center gap-3 mb-6">
                                <span className="text-3xl font-bold">
                                    {formatPrice(currentPrice)}
                                </span>
                                {product.sale_price && (
                                    <span className="text-xl text-slate-500 line-through">
                                        {formatPrice(product.price)}
                                    </span>
                                )}
                            </div>

                            {/* Description */}
                            {product.short_description && (
                                <p className="text-slate-600 mb-6">{product.short_description}</p>
                            )}

                            {/* Stock Status */}
                            <div className="mb-6">
                                {product.stock_quantity > 0 ? (
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                        <span className="text-green-700 font-medium">
                                            In Stock ({product.stock_quantity} available)
                                        </span>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                        <span className="text-red-700 font-medium">Out of Stock</span>
                                    </div>
                                )}
                            </div>

                            {/* Quantity and Actions */}
                            {product.stock_quantity > 0 && (
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4">
                                        <label className="font-medium">Quantity:</label>
                                        <div className="flex items-center gap-2">
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            >
                                                -
                                            </Button>
                                            <Input
                                                type="number"
                                                min="1"
                                                max={product.stock_quantity}
                                                value={quantity}
                                                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                                className="w-20 text-center"
                                            />
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                onClick={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))}
                                            >
                                                +
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="flex gap-3">
                                        <Button 
                                            onClick={handleAddToCart}
                                            className="flex-1"
                                            size="lg"
                                        >
                                            <ShoppingCart className="h-4 w-4 mr-2" />
                                            Add to Cart
                                        </Button>
                                        <Button 
                                            variant="outline" 
                                            size="lg"
                                            onClick={handleAddToWishlist}
                                        >
                                            <Heart className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Specifications */}
                        {product.specifications && Object.keys(product.specifications).length > 0 && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Specifications</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-2">
                                        {Object.entries(product.specifications).map(([key, value]) => (
                                            <div key={key} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                                                <span className="font-medium capitalize">{key.replace('_', ' ')}</span>
                                                <span className="text-slate-600">{value}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>

                {/* Full Description */}
                <Card className="mb-12">
                    <CardHeader>
                        <CardTitle>Description</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: product.description }} />
                    </CardContent>
                </Card>

                {/* Reviews */}
                {product.reviews.length > 0 && (
                    <Card className="mb-12">
                        <CardHeader>
                            <CardTitle>Customer Reviews</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6">
                                {product.reviews.map((review) => (
                                    <div key={review.id} className="border-b border-gray-100 pb-6 last:border-0">
                                        <div className="flex items-start justify-between mb-2">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="font-medium">{review.user.name}</span>
                                                    {review.is_verified_purchase && (
                                                        <Badge variant="secondary" className="text-xs">
                                                            Verified Purchase
                                                        </Badge>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="flex">
                                                        {renderStars(review.rating)}
                                                    </div>
                                                    <span className="text-sm text-slate-500">
                                                        {new Date(review.created_at).toLocaleDateString()}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        {review.title && (
                                            <h4 className="font-medium mb-2">{review.title}</h4>
                                        )}
                                        {review.comment && (
                                            <p className="text-slate-600">{review.comment}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div>
                        <h2 className="text-2xl font-bold mb-6">Related Products</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {relatedProducts.map((relatedProduct) => (
                                <Card key={relatedProduct.id} className="group hover:shadow-lg transition-shadow">
                                    <CardHeader className="p-0">
                                        <div className="relative aspect-square bg-gradient-to-br from-slate-100 to-slate-200 rounded-t-lg overflow-hidden">
                                            {relatedProduct.images && relatedProduct.images[0] ? (
                                                <img
                                                    src={relatedProduct.images[0]}
                                                    alt={relatedProduct.name}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <span className="text-6xl">⌚</span>
                                                </div>
                                            )}
                                        </div>
                                    </CardHeader>
                                    <CardContent className="p-4">
                                        <CardTitle className="text-lg leading-tight mb-2">{relatedProduct.name}</CardTitle>
                                        <div className="text-lg font-bold">
                                            {formatPrice(relatedProduct.sale_price || relatedProduct.price)}
                                        </div>
                                    </CardContent>
                                    <CardContent className="p-4 pt-0">
                                        <Link href={`/products/${relatedProduct.slug}`}>
                                            <Button className="w-full">View Details</Button>
                                        </Link>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                )}

                {/* Back to Products */}
                <div className="mt-12 text-center">
                    <Link href="/products">
                        <Button variant="outline">
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Back to Products
                        </Button>
                    </Link>
                </div>
            </div>
        </AppShell>
    );
}