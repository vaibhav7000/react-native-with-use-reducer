import { useContext, useEffect, useState } from "react";
import { View, Text, Image, Button, FlatList } from "react-native";
import { ShoppingCartContext } from "../Store/Store";

const Cart = props => {
    const { cart, setCart } = useContext(ShoppingCartContext);

    return (
        <View style={{
            flex: 1,
        }}>
            {cart.items.length ? <FlatList keyExtractor={item => item.id} data={cart.items} renderItem={({item}) => {
                return <Product added={item.added} id={item.id} title={item.title} price={item.price} src={item.src} quantity={item.quantity} />
            }} /> : <Text>Cart Is Empty</Text>}
        </View>
    )
}


const Product = ({id, title, description, quantity, price, src, added}) => {

    return (
        <View style={{
            flexDirection: 'row',
            padding: 20,
            columnGap: 20
        }}>
            <View style={{
                
            }}>
                <Image source={{
                    uri: src
                }} height={100} width={100} />
            </View>

            <View style={{
                rowGap: 10
            }}>
                <Text style={{
                    width: 200
                }}>
                    {title}
                </Text>

                <Text>
                    {added}
                </Text>

                <Text>
                    {price}
                </Text>
            </View>
        </View>
    )
}

export default Cart


/*  

    useState hook is used to handle state of components, but when we have to handle complex state variables like objects then it becomes very difficult to matain the state. 

    We should always biffercate the state-variables into single state-variables, but when dealing with shopping cart, we have to maintain the single state variable in which we will add, remove items but this makes the state variable code more difficult to write and error prone.


    If we have to maintain the state that represets complex objects than maintaining the state with useState is not a good option rather go with the "useReducer with useState"

*/
