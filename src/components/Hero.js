import React from 'react';

function Hero({ onShopNow }) {
    return ( <
        section className = "hero" >
        <
        div className = "hero-inner" >
        <
        aside className = "social-col" >
        <
        div className = "social" > f < /div> <
        div className = "social" > in < /div> <
        div className = "social" > t < /div> < /
        aside >

        <
        div className = "hero-content" >
        <
        div className = "eyebrow" > PREMIUM COLLECTION < /div> <
        h1 className = "hero-title" > Discover Your Style at Gail Shop < /h1> <
        p className = "hero-copy" >
        Explore our exclusive collection of elegant dresses and premium cosmetics.Find the perfect pieces to express your unique style and beauty. <
        /p> <
        button className = "btn-primary"
        onClick = { onShopNow } > Shop Now < /button> <
        div className = "dots" >
        <
        span className = "dot active" / >
        <
        span className = "dot" / >
        <
        /div> < /
        div >

        <
        div className = "hero-media" >
        <
        img src = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop"
        alt = "Hero Banner"
        style = {
            { width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' } }
        /> < /
        div > <
        /div> < /
        section >
    );
}

export default Hero;