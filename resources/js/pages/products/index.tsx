import React from 'react';
import { Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AppShell } from '@/components/app-shell';
import { Heart, ShoppingCart, Search } from 'lucide-react';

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
}

interface PaginatedProducts {
    data: Product[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
}

interface Props {
    products: PaginatedProducts;
    categories: Category[];
    brands: string[];
    filters: {
        category?: string;
        brand?: string;
        search?: string;
        sort?: string;
    };
    [key: string]: unknown;
}

export default function ProductIndex({ products, categories, brands, filters }: Props) {
    const formatPrice = (price: number) => {
        return `$${price.toFixed(2)}`;
    };

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const search = formData.get('search') as string;
        
        router.get('/products', {
            ...filters,
            search: search || undefined,
        }, {
            preserveState: true,
            replace: true,
        });
    };

    const handleFilterChange = (key: string, value: string) => {
        router.get('/products', {
            ...filters,
            [key]: value || undefined,
        }, {
            preserveState: true,
            replace: true,
        });
    };

    return (
        <AppShell>
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold mb-4">⌚ Watch Collection</h1>
                    <p className="text-slate-600">Discover our complete range of luxury timepieces</p>
                </div>

                {/* Filters */}
                <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {/* Search */}
                        <form onSubmit={handleSearch} className="flex gap-2">
                            <Input
                                name="search"
                                placeholder="Search watches..."
                                defaultValue={filters.search || ''}
                                className="flex-1"
                            />
                            <Button type="submit" size="icon">
                                <Search className="h-4 w-4" />
                            </Button>
                        </form>

                        {/* Category Filter */}
                        <Select
                            value={filters.category || ''}
                            onValueChange={(value) => handleFilterChange('category', value)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="All Categories" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="">All Categories</SelectItem>
                                {categories.map((category) => (
                                    <SelectItem key={category.id} value={category.slug}>
                                        {category.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        {/* Brand Filter */}
                        <Select
                            value={filters.brand || ''}
                            onValueChange={(value) => handleFilterChange('brand', value)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="All Brands" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="">All Brands</SelectItem>
                                {brands.map((brand) => (
                                    <SelectItem key={brand} value={brand}>
                                        {brand}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        {/* Sort */}
                        <Select
                            value={filters.sort || ''}
                            onValueChange={(value) => handleFilterChange('sort', value)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Sort by" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="">Latest</SelectItem>
                                <SelectItem value="price_asc">Price: Low to High</SelectItem>
                                <SelectItem value="price_desc">Price: High to Low</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Results Info */}
                <div className="flex justify-between items-center mb-6">
                    <p className="text-slate-600">
                        Showing {products.data.length} of {products.total} products
                    </p>
                    {Object.values(filters).some(f => f) && (
                        <Button
                            variant="outline"
                            onClick={() => router.get('/products')}
                        >
                            Clear Filters
                        </Button>
                    )}
                </div>

                {/* Products Grid */}
                {products.data.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                        {products.data.map((product) => (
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
                                    <Button size="icon" variant="outline">
                                        <ShoppingCart className="h-4 w-4" />
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <div className="text-6xl mb-4">🔍</div>
                        <h3 className="text-xl font-semibold mb-2">No products found</h3>
                        <p className="text-slate-600 mb-4">Try adjusting your filters or search terms</p>
                        <Button onClick={() => router.get('/products')}>
                            Clear All Filters
                        </Button>
                    </div>
                )}

                {/* Pagination */}
                {products.last_page > 1 && (
                    <div className="flex justify-center">
                        <div className="flex gap-2">
                            {products.links.map((link, index) => (
                                <Button
                                    key={index}
                                    variant={link.active ? "default" : "outline"}
                                    size="sm"
                                    disabled={!link.url}
                                    onClick={() => link.url && router.get(link.url)}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </AppShell>
    );
}