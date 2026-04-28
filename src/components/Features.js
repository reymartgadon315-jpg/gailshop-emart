import React from 'react';

function Features() {
    const items = [
        { id: 1, title: 'Free Shipping', copy: 'On orders over $50', icon: '🚚' },
        { id: 2, title: '24/7 Support', copy: 'Expert customer service', icon: '💬' },
        { id: 3, title: '30 Day Returns', copy: 'Easy & hassle-free', icon: '↩️' },
        { id: 4, title: 'Secure Payment', copy: 'Safe checkout guaranteed', icon: '🔒' },
    ];

    return ( <
        section className = "features" >
        <
        div className = "features-inner" > {
            items.map(it => ( <
                div className = "feature"
                key = { it.id } >
                <
                div className = "feat-icon" > { it.icon } < /div> <
                div className = "feat-body" >
                <
                div className = "feat-title" > { it.title } < /div> <
                div className = "feat-copy" > { it.copy } < /div> < /
                div > <
                /div>
            ))
        } <
        /div> < /
        section >
    );
}

export default Features;