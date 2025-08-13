import { createContext, useState } from "react";

export const cartContext = createContext()

function CartContext({children}) {
    const [cart, setCart] = useState([]);
     
    const addToCart = (product) => {
        console.log("addToCart",product)
        setCart((prv) => {
            const existingProduct= prv.find(item=>item.id===product.id);
            if(existingProduct){
                return prv.map(prod => {
                    return {...prod, qty : prod.id === existingProduct.id ? prod.qty + 1: prod.qty}
                })
            }
            return [...prv, {...product, qty: 1}];
        })
    }

    const removeFromCart = (id) => {
        setCart((prv)=>{
            return prv.filter( item => item.id !== id)
        })
    }

    // const updateCart = (qty,id) => {
    //     setCart( (prv) => {
    //          return prv.map( item => item.id === id ? {...item, qty} : item);
    //     })
    // }

    return <cartContext.Provider value={{cart,addToCart, removeFromCart}}>
        {children}
    </cartContext.Provider>
}

export default CartContext;