import { useContext, useMemo } from "react";
import { View, Text, Button, Image, TouchableOpacity, FlatList } from "react-native";

import { ProductContext, ShoppingCartContext } from "../Store/Store";


const Shopping = props => {

    const { products, loading } = useContext(ProductContext);

    return (
        <View style={{
            flex: 1,
        }}>
            {loading ? <Text>Loading...</Text> : <FlatList keyExtractor={item => item.id} ItemSeparatorComponent={() => {
                return <View style={{
                    height: 40
                }}></View>
            }} columnWrapperStyle={{
                flex: 1,
                justifyContent: "space-between"
            }} numColumns={2} data={products} renderItem={({ item }) => {
                return <Product id={item.id} title={item.title} price={item.price} description={item.description} src={item.image} quantity={item.quantity} />
            }} />}
        </View>
    )
}




const Product = ({ id, title, price, description, quantity, src }) => {

    const { cart, setCart } = useContext(ShoppingCartContext);

    const disableAddToCart = useMemo(function () {
        return cart.items.length ? cart.items.find(function (data) {
            if (data.id === id) {
                return quantity > data.added ? false : true
            }

            return false
        }) : false;
    }, [cart]);

    return (
        <View style={{
            alignItems: "center",
            rowGap: 10
        }}>
            <Image source={{
                uri: src
            }} height={100} width={100} />

            <Text style={{
                width: 150,
                fontSize: 16,
                textAlign: 'center'
            }}>
                {title}
            </Text>

            <Text style={{
                fontSize: 16
            }}>
                {price}
            </Text>

            <Text style={{
                    width: 150,
                    fontSize: 16,
                    textAlign: 'center'
                }}>
                    {quantity}
            </Text>

            <TouchableOpacity disabled={disableAddToCart} onPress={() => {
                const itemIndex = cart.items.findIndex(pr => pr.id === id);

                if (itemIndex !== -1) {

                    cart.items[itemIndex].added += 1;

                    const final = {
                        items: [
                            ...cart.items
                        ]
                    }

                    setCart(final);
                    return
                }

                const final = {
                    items: [...cart.items, {
                        id, title, src, price, quantity, added: 1
                    }]
                }
                setCart(final)
            }}>

                <Text style={{
                    fontSize: 20
                }}>
                    Add to Cart
                </Text>
            </TouchableOpacity>

        </View>
    )
}

export default Shopping