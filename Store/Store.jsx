import { createContext, useEffect, useState } from "react";
import { View, Text } from "react-native"

const ShoppingCartContext = createContext();

const ShoppingCartProvider = ({ children }) => {

    // this state-variable will be storing the items
    const [cart, setCart] = useState({
        items: [],
        totalValue: 0
    })

    return (
        <ShoppingCartContext value={{
            cart, setCart
        }}>
            {children}
        </ShoppingCartContext>
    )
}

const ProductContext = createContext();

const ProductProvider = ({children}) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(function() {
        fetch('https://fakestoreapi.com/products').then(response => response.json()).then(data => {
            const final = data.map(d => {
                return {
                    ...d,
                    quantity: Math.floor(Math.random() * 10),
                }
            })

            setProducts(final);
            setLoading(false);
        })
    }, []);

    return (
        <ProductContext value={{
            products,
            setProducts,
            loading,
            setLoading
        }}>
            {children}
        </ProductContext>
    )
}

export {
    ShoppingCartContext,
    ProductContext,
    ShoppingCartProvider,
    ProductProvider
}