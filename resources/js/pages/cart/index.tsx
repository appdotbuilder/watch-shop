import React from 'react';
import { Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { AppShell } from '@/components/app-shell';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';

interface Product {
    id: number;
    name: string;
    slug: string;
    price: number;
    sale_price?: number;
    images?: string[];
    brand?: string;
    stock_quantity: number;
}

interface CartItem {
    id: number;
    quantity: number;
    product: Product;
}

interface Props {
    cartItems: CartItem[];
    total: number;
    [key: string]: unknown;
}

export default function CartIndex({ cartItems, total }: Props) {
    const formatPrice = (price: number) => {
        return `$${price.toFixed(2)}`;
    };

    const updateQuantity = (cartItemId: number, newQuantity: number) => {
        if (newQuantity < 1) return;
        
        router.patch(`/cart/${cartItemId}`, {
            quantity: newQuantity
        }, {
            preserveScroll: true,
        });
    };

    const removeItem = (cartItemId: number) => {
        router.delete(`/cart/${cartItemId}`, {
            preserveScroll: true,
        });
    };

    const itemTotal = (item: CartItem) => {
        const price = item.product.sale_price || item.product.price;
        return price * item.quantity;
    };

    if (cartItems.length === 0) {
        return (
            <AppShell>
                <div className="container mx-auto px-4 py-8">
                    <div className="text-center py-16">
                        <div className="text-8xl mb-6">🛒</div>
                        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
                        <p className="text-slate-600 mb-8">
                            Looks like you haven't added any watches to your cart yet.
                        </p>
                        <Link href="/products">
                            <Button size="lg">
                                <ShoppingBag className="h-4 w-4 mr-2" />
                                Start Shopping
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
                <h1 className="text-3xl font-bold mb-8">🛒 Shopping Cart</h1>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {cartItems.map((item) => (
                            <Card key={item.id}>
                                <CardContent className="p-6">
                                    <div className="flex gap-4">
                                        {/* Product Image */}
                                        <div className="w-24 h-24 bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg overflow-hidden flex-shrink-0">
                                            {item.product.images && item.product.images[0] ? (
                                                <img
                                                    src={item.product.images[0]}
                                                    alt={item.product.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <span className="text-2xl">⌚</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Product Details */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <Link 
                                                        href={`/products/${item.product.slug}`}
                                                        className="text-lg font-semibold hover:text-blue-600"
                                                    >
                                                        {item.product.name}
                                                    </Link>
                                                    {item.product.brand && (
                                                        <p className="text-sm text-slate-600">{item.product.brand}</p>
                                                    )}
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => removeItem(item.id)}
                                                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>

                                            {/* Price */}
                                            <div className="flex items-center gap-2 mb-4">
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

                                            {/* Quantity Controls */}
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        disabled={item.quantity <= 1}
                                                    >
                                                        <Minus className="h-3 w-3" />
                                                    </Button>
                                                    <Input
                                                        type="number"
                                                        min="1"
                                                        max={item.product.stock_quantity}
                                                        value={item.quantity}
                                                        onChange={(e) => {
                                                            const newQuantity = parseInt(e.target.value) || 1;
                                                            if (newQuantity !== item.quantity) {
                                                                updateQuantity(item.id, newQuantity);
                                                            }
                                                        }}
                                                        className="w-16 text-center h-8"
                                                    />
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        disabled={item.quantity >= item.product.stock_quantity}
                                                    >
                                                        <Plus className="h-3 w-3" />
                                                    </Button>
                                                </div>
                                                <div className="text-lg font-bold">
                                                    {formatPrice(itemTotal(item))}
                                                </div>
                                            </div>

                                            {/* Stock Warning */}
                                            {item.product.stock_quantity < 5 && (
                                                <p className="text-sm text-orange-600 mt-2">
                                                    Only {item.product.stock_quantity} left in stock
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <Card className="sticky top-4">
                            <CardHeader>
                                <CardTitle>Order Summary</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span>Subtotal ({cartItems.length} items)</span>
                                        <span>{formatPrice(total)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Shipping</span>
                                        <span className="text-green-600">Free</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Tax</span>
                                        <span>Calculated at checkout</span>
                                    </div>
                                    <hr />
                                    <div className="flex justify-between text-lg font-bold">
                                        <span>Total</span>
                                        <span>{formatPrice(total)}</span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <Button className="w-full" size="lg">
                                        Proceed to Checkout
                                    </Button>
                                    <Link href="/products" className="block">
                                        <Button variant="outline" className="w-full">
                                            Continue Shopping
                                        </Button>
                                    </Link>
                                </div>

                                {/* Features */}
                                <div className="border-t pt-4 space-y-2 text-sm text-slate-600">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                        <span>Free shipping on all orders</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        <span>30-day return guarantee</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                                        <span>Secure payment processing</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}