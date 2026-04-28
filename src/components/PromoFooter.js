import React, { useState } from 'react';

function PromoFooter({ onSubscribe }) {
    const [email, setEmail] = useState('');
    const [msg, setMsg] = useState('');

    function subscribe() {
        if (!email || !email.includes('@')) {
            setMsg('Please enter a valid email');
            return;
        }
        setMsg('Thanks! Subscribed to Gail Shop.');
        onSubscribe && onSubscribe(email);
    }

    return ( <
        footer className = "promo-footer" >
        <
        div className = "promo-inner" >
        <
        div className = "promo-left" >
        <
        div className = "promo-media" >
        <
        img src = "https://images.unsplash.com/photo-1595777707802-41d0fe4e8b57?w=300&h=300&fit=crop"
        alt = "Gail Shop"
        style = {
            { width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' } }
        /> < /
        div > <
        div className = "promo-info" >
        <
        h4 > GAIL SHOP < /h4> <
        p > Premium fashion and cosmetics
        for the modern woman.Discover elegance, style, and beauty all in one place. < /p> <
        div className = "social-dots" > 👗💄✨👜 < /div> < /
        div > <
        /div>

        <
        div className = "promo-columns" >
        <
        div className = "col" >
        <
        h5 > Shop < /h5> <
        ul >
        <
        li > Dresses < /li> <
        li > Cosmetics < /li> <
        li > New Arrivals < /li> < /
        ul > <
        /div> <
        div className = "col" >
        <
        h5 > Company < /h5> <
        ul >
        <
        li > About Us < /li> <
        li > Careers < /li> <
        li > Press < /li> < /
        ul > <
        /div> <
        div className = "col" >
        <
        h5 > Support < /h5> <
        ul >
        <
        li > Contact Us < /li> <
        li > Returns & Exchanges < /li> <
        li > Shipping Info < /li> < /
        ul > <
        /div> <
        div className = "col cta" >
        <
        h5 > Subscribe < /h5> <
        input className = "sub-input"
        value = { email }
        onChange = { e => setEmail(e.target.value) }
        placeholder = "Your email address" /
        >
        <
        button className = "btn-primary"
        onClick = { subscribe } > Subscribe < /button> {
        msg && < div style = {
            { marginTop: 8, color: '#444' }
        } > { msg } < /div>} < /
        div > <
        /div> < /
        div > <
        /footer>
    );
}

export default PromoFooter;