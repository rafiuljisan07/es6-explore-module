/**  to get something from local storage;
 *   1.You will get it as a string  
 *   2.Convert it to JavaScript object/array  
 * */

const getCartFromLS = () => {
    const getCartString = localStorage.getItem('cart');

    if (getCartString) {
        const storedCart = JSON.parse(getCartString);
        return storedCart;
    }
    else {
        return [];
    }
}

const saveCartToLS = cart => {
    const stringifiedCart = JSON.stringify(cart);
    localStorage.setItem('cart', stringifiedCart)
}
const addCartToLS = id => {
    const cart = getCartFromLS();
    cart.push(id)
    // save new cart to the local storage
    saveCartToLS(cart);
}

export {getCartFromLS as get, addCartToLS as add};


