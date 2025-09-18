import React, { useState, useEffect } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useCartStore } from "../store/cartStore";

// helper for API/local images
const getImageSource = (img) => (typeof img === "string" ? { uri: img } : img);

export default function ProductScreen({ route, navigation }) {
    const { product } = route.params;
    const { addToCart, items, increment, decrement } = useCartStore();

    // check if product is already in cart
    const existingItem = items.find((i) => i.id === product.id);
    const [qty, setQty] = useState(existingItem ? existingItem.qty : 0);

    // keep qty in sync if cart changes
    useEffect(() => {
        const found = items.find((i) => i.id === product.id);
        setQty(found ? found.qty : 0);
    }, [items, product.id]);

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
                {/* Product image */}
                <Image source={getImageSource(product.image)} style={styles.image} />

                {/* Info */}
                <View style={styles.info}>
                    <Text style={styles.name}>{product.title || product.name}</Text>
                    {product.category && <Text style={styles.category}>{product.category}</Text>}

                    <Text style={styles.price}>₹{product.price}</Text>

                    {product.description && <Text style={styles.desc}>{product.description}</Text>}
                </View>
            </ScrollView>

            {/* Floating add-to-cart bar */}
            <View style={styles.footer}>
                {qty === 0 ? (
                    <TouchableOpacity
                        style={styles.addBtn}
                        onPress={() => {
                            addToCart(product, 1);
                        }}
                    >
                        <Text style={styles.addText}>Add to Cart</Text>
                    </TouchableOpacity>
                ) : (
                    <View style={styles.counterWrap}>
                        <TouchableOpacity
                            style={styles.counterBtn}
                            onPress={() => {
                                decrement(product.id);
                            }}
                        >
                            <Text style={styles.counterTxt}>−</Text>
                        </TouchableOpacity>

                        <Text style={styles.qty}>{qty}</Text>

                        <TouchableOpacity
                            style={styles.counterBtn}
                            onPress={() => {
                                increment(product.id);
                            }}
                        >
                            <Text style={styles.counterTxt}>＋</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff" },

    image: {
        width: "100%",
        height: 300,
        resizeMode: "contain",
        backgroundColor: "#f9f9f9",
    },

    info: { padding: 16 },
    name: { fontSize: 20, fontWeight: "700", color: "#111" },
    category: { fontSize: 14, color: "#6b7280", marginVertical: 4 },
    price: { fontSize: 22, fontWeight: "700", color: "#16a34a", marginVertical: 12 },
    desc: { fontSize: 14, lineHeight: 20, color: "#374151" },

    footer: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: 16,
        backgroundColor: "#fff",
        borderTopWidth: 1,
        borderTopColor: "#eee",
        alignItems: "center",
    },
    addBtn: {
        backgroundColor: "#16a34a",
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: "center",
        width: "100%",
    },
    addText: { color: "#fff", fontWeight: "700", fontSize: 16 },

    counterWrap: {
        flexDirection: "row",
        alignItems: "center",
        borderRadius: 30,
        borderWidth: 1,
        borderColor: "#16a34a",
        paddingHorizontal: 12,
        paddingVertical: 6,
    },
    counterBtn: { paddingHorizontal: 8, paddingVertical: 4 },
    counterTxt: { fontSize: 20, fontWeight: "800", color: "#16a34a" },
    qty: { fontSize: 16, fontWeight: "700", marginHorizontal: 12, color: "#111" },
});
