import React, { use, useEffect, useState } from 'react';
import Battle from './bottle';
import Cart from './cart';
import '../styles/bottles.css'
import { add, get } from '../utilities/localStorage';

const Bottles = ({ promiseBottles }) => {
    const [cart, setCart] = useState([]);

    const bottlesData = use(promiseBottles);

    // useEffect 
    useEffect(() => {
        const storedCartIds = get()
        // console.log(storedCartIds)

        const storedCart = [];

        for (const id of storedCartIds) {
         const cartBottle =   bottlesData.find(bottle => bottle.id === id);
         if (cartBottle) {
            storedCart.push(cartBottle)
         }
        }
        setCart(storedCart)
    }, [bottlesData])


    const handleAddToCart = (bottle) => {
        const newCart = [...cart, bottle];
        setCart(newCart);
        add(bottle.id);
    }
    const handleRemoveCart = id => {
       const remainingBottles = cart.filter(bottle => bottle.id !== id);
       setCart(remainingBottles)
    }
    return (
        <div>
            <h2>Bottles: {bottlesData.length}</h2>
            <h2>Added to Cart: {cart.length} </h2>
            <Cart cart={cart} handleRemoveCart={handleRemoveCart} ></Cart>
            <div className='parent'>
                {
                    bottlesData.map(bottle => <Battle
                        key={bottle.id}
                        bottle={bottle}
                        handleAddToCart={handleAddToCart} >

                    </Battle>)
                }
            </div>
        </div>
    );
};

export default Bottles;