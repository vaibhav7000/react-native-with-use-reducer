import React from "react";
import { View, Text } from "react-native"

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import Shopping from "./Shopping";
import Cart from "./Cart";


const Navigation = () => {
    const Tab = createBottomTabNavigator();

    return (
        <NavigationContainer>
            <Tab.Navigator initialRouteName="Shopping">
                <Tab.Screen name="Shopping" component={Shopping} />
                <Tab.Screen name="Cart" component={Cart} />
            </Tab.Navigator>
        </NavigationContainer>
    )
}

export default Navigation;