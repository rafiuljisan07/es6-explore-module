import React from 'react';

const Cart = ({cart, handleRemoveCart}) => {
    // console.log(cart)
    return (
        <div style={{display: 'flex', gap: '10px', paddingBottom: '20px'}}>
            {
                cart.map(bottle => <div>
                    <img style={{width:'100px'}} src={bottle.img} alt="" />
                    <button onClick={() => handleRemoveCart(bottle.id)}>x</button>
                </div>)
            }
        </div>
    );
};

export default Cart;