import React from "react";
import { TouchableOpacity, View, Text } from "react-native";
import { useCartStore } from "../store/cartStore";

export default function CartButton({ navigation }) {
    const count = useCartStore((s) => s.totalItems());

    return (
        <TouchableOpacity onPress={() => navigation.navigate("Cart")} style={{ paddingRight: 12 }}>
            <View style={{ position: "relative" }}>
                <Text style={{ fontSize: 20 }}>🛒</Text>
                {count > 0 && (
                    <View
                        style={{
                            position: "absolute",
                            right: -8,
                            top: -6,
                            backgroundColor: "#22c55e",
                            borderRadius: 999,
                            paddingHorizontal: 6,
                            paddingVertical: 1,
                            minWidth: 18,
                            alignItems: "center",
                        }}
                    >
                        <Text style={{ color: "white", fontSize: 12, fontWeight: "700" }}>
                            {count}
                        </Text>
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );
}
