import React from 'react';

function Collections({ onShop }) {
    return ( <
        section className = "collections" >
        <
        div className = "collection-grid" >
        <
        div className = "card large" >
        <
        div className = "card-media" >
        <
        img src = "https://images.unsplash.com/photo-1595777707802-41d0fe4e8b57?w=600&h=600&fit=crop"
        alt = "Dresses Collection"
        style = {
            { width: '100%', height: '100%', objectFit: 'cover' } }
        /> < /
        div > <
        div className = "card-body" >
        <
        h3 > ELEGANT DRESSES < /h3> <
        button className = "btn-ghost"
        onClick = {
            () => onShop('dresses')
        } > Shop < /button> < /
        div > <
        /div>

        <
        div className = "right-grid" >
        <
        div className = "card small" >
        <
        div className = "card-body" >
        <
        h4 > COSMETICS < /h4> <
        button className = "btn-ghost"
        onClick = {
            () => onShop('cosmetics')
        } > Shop < /button> < /
        div > <
        div className = "card-media small" >
        <
        img src = "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop"
        alt = "Cosmetics"
        style = {
            { width: '100%', height: '100%', objectFit: 'cover' } }
        /> < /
        div > <
        /div>

        <
        div className = "card stacked" >
        <
        div className = "card small media-small" >
        <
        div style = {
            { backgroundImage: 'url(https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=200&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center', width: '100%', height: '100%' } } > SUMMER COLLECTION < /div> < /
        div > <
        div className = "card small media-small" >
        <
        div style = {
            { backgroundImage: 'url(https://images.unsplash.com/photo-1631214174585-fe5582164203?w=400&h=200&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center', width: '100%', height: '100%' } } > NEW ARRIVALS < /div> < /
        div > <
        /div> < /
        div > <
        /div> < /
        section >
    );
}

export default Collections;