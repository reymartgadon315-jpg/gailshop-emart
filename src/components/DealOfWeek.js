import React from 'react';

function DealOfWeek({ onShopDeal }) {
    return ( <
        section className = "deal-week" >
        <
        div className = "deal-inner" >
        <
        div className = "deal-content" >
        <
        div className = "eyebrow small" > EXCLUSIVE OFFER < /div> <
        h3 className = "deal-title" > Weekly Flash Sale: Up to 50 % Off Cosmetics < /h3> <
        p className = "deal-copy" >
        Don 't miss our exclusive weekly deals! Get premium cosmetics and trendy dresses at unbeatable prices. Limited stocks available! < /
        p > <
        button className = "btn-primary"
        onClick = { onShopDeal } > Shop Deal < /button> < /
        div > <
        div className = "deal-media" >
        <
        img src = "https://images.unsplash.com/photo-1588408541694-ce5f96541ecf?w=600&h=400&fit=crop"
        alt = "Weekly Deal"
        style = {
            { width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' } }
        /> < /
        div > <
        /div> < /
        section >
    );
}

export default DealOfWeek;