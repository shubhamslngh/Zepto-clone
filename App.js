import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import MainScreen from "./screens/MainScreen";
import HomeScreen from "./screens/HomeScreen";
import ProductScreen from "./screens/ProductScreen";
import CartScreen from "./screens/CartScreen";
import CartButton from "./components/CartButton";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Main">
        <Stack.Screen name="Main" component={MainScreen} options={{ title: "Zepto" }} />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            title: "Products",
            headerRight: () => <CartButton navigation={navigation} />,
          })}
        />
        <Stack.Screen
          name="Product"
          component={ProductScreen}
          options={({ navigation }) => ({
            title: "Details",
            headerRight: () => <CartButton navigation={navigation} />,
          })}
        />
        <Stack.Screen name="Cart" component={CartScreen} options={{ title: "Your Cart" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
