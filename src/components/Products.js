import React, { useState, forwardRef } from 'react';
import { productsData } from '../data/products';

const Products = forwardRef(function Products(_, ref) {
    const [products] = useState(productsData);
    const [activeTab, setActiveTab] = useState('ALL');
    const [wishlist, setWishlist] = useState(new Set());

    function toggleWishlist(id) {
        setWishlist(prev => {
            const copy = new Set(prev);
            if (copy.has(id)) copy.delete(id);
            else copy.add(id);
            return copy;
        });
    }

    function loadMore() {
        // In a real app, this would fetch more products from an API
        alert('More products loading...');
    }

    function filtered() {
        if (activeTab === 'ALL') return products;
        if (activeTab === 'DRESSES') return products.filter(p => p.category === 'Dresses');
        if (activeTab === 'COSMETICS') return products.filter(p => p.category === 'Cosmetics');
        if (activeTab === 'NEW ARRIVALS') return products.slice(0, 4);
        if (activeTab === 'BEST SELLER') return products.filter((_, i) => i % 2 === 0);
        if (activeTab === 'TOP RATED') return products.filter(p => p.reviews > 1000);
        return products;
    }

    return ( <
        section className = "products"
        ref = { ref } >
        <
        div className = "products-inner" >
        <
        h2 className = "products-title" > OUR TRENDY PRODUCTS < /h2> <
        div className = "products-tabs" > {
            ['ALL', 'DRESSES', 'COSMETICS', 'TOP RATED'].map(tab => ( <
                button key = { tab }
                className = { `tab ${tab === activeTab ? 'active' : ''}` }
                onClick = {
                    () => setActiveTab(tab)
                } > { tab } <
                /button>
            ))
        } <
        /div>

        <
        div className = "product-grid" > {
            filtered().map(p => ( <
                div key = { p.id }
                className = "product-card" >
                <
                div className = "product-media" >
                <
                img src = { p.image }
                alt = { p.title }
                style = {
                    { width: '100%', height: '100%', objectFit: 'cover' }
                }
                /> < /
                div > <
                div className = "product-meta" >
                <
                div className = "product-cat" > { p.category } < /div> <
                div className = "wishlist"
                style = {
                    { cursor: 'pointer' }
                }
                onClick = {
                    () => toggleWishlist(p.id)
                } > { wishlist.has(p.id) ? '♥' : '♡' } <
                /div> < /
                div > <
                div className = "product-title" > { p.title } < /div> <
                div className = "product-bottom" >
                <
                div className = "product-reviews" > ★★★★★ < span className = "rev-count" > {
                    (p.reviews / 1000).toFixed(1)
                }
                k reviews < /span> < /
                div > <
                div className = "product-price" > $ { p.price } < /div> < /
                div > <
                /div>
            ))
        } <
        /div>

        <
        div className = "products-footer" >
        <
        button className = "btn-primary"
        onClick = { loadMore } > Load More < /button> < /
        div > <
        /div> < /
        section >
    );
});

export default Products;