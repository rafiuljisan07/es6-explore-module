import React from 'react';

const Battle = ({bottle, handleAddToCart}) => {
    const {name, img, price, ratings, seller, stock} = bottle;
    // console.log(bottle)
    return (
        <div className='card'>
            <img style={{width: '310px', borderRadius: '10px'}} src={img} alt="" />
            <h2>{name}</h2>
            <h4>Brand: {seller}</h4>
            <h5>Price: ${price}</h5>
            <p>Ratings: {ratings}</p>
            <p>Reaming {stock}</p>
            <button onClick={() => handleAddToCart(bottle)}>Buy Now</button>
        </div>
    );
};

export default Battle;