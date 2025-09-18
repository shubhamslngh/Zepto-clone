import React from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet, Dimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useCartStore } from "../store/cartStore";

const { width } = Dimensions.get("window");

const ProductCard = ({ product, onPress }) => {
    const insets = useSafeAreaInsets();
    const CARD_WIDTH = (width - (insets.left + insets.right) - 48) / 2;

    const getQty = useCartStore((s) => s.getQty(product.id));
    const addToCart = useCartStore((s) => s.addToCart);
    const increment = useCartStore((s) => s.increment);
    const decrement = useCartStore((s) => s.decrement);

    return (
        <TouchableOpacity
            style={[styles.card, { width: CARD_WIDTH }]}
            activeOpacity={0.9}
            onPress={() => onPress(product)}
        >
            {/* Image with floating button */}
            <View style={styles.imgWrap}>
                <Image source={{ uri: product.image }} style={styles.image} />

                {getQty === 0 ? (
                    <TouchableOpacity
                        style={styles.addBtn}
                        onPress={() => addToCart(product, 1)}
                    >
                        <Text style={styles.addTxt}>ADD</Text>
                    </TouchableOpacity>
                ) : (
                    <View style={styles.counterWrap}>
                        <TouchableOpacity
                            onPress={() => decrement(product.id)}
                            style={styles.counterBtn}
                        >
                            <Text style={styles.counterTxt}>−</Text>
                        </TouchableOpacity>
                        <Text style={styles.qty}>{getQty}</Text>
                        <TouchableOpacity
                            onPress={() => increment(product.id, product)}
                            style={styles.counterBtn}
                        >
                            <Text style={styles.counterTxt}>＋</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>

            {/* Info */}
            <View style={styles.info}>
                <Text style={styles.name} numberOfLines={2}>
                    {product.title}
                </Text>
                <Text style={styles.meta}>{product.category}</Text>
                <Text style={styles.price}>₹{product.price}</Text>
            </View>
        </TouchableOpacity>
    );
};

export default ProductCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        borderRadius: 10,
        padding: 8,
        marginBottom: 14,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 1 },
        shadowRadius: 4,
        elevation: 2,
    },
    imgWrap: {
        width: "100%",
        height: 120,
        borderRadius: 10,
        backgroundColor: "#f9f9f9",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 8,
        position: "relative",
    },
    image: {
        width: "85%",
        height: "85%",
        resizeMode: "contain",
    },
    addBtn: {
        position: "absolute",
        bottom: 6,
        right: 6,
        backgroundColor: "#16a34a",
        paddingVertical: 4,
        paddingHorizontal: 12,
        borderRadius: 6,
    },
    addTxt: { color: "#fff", fontWeight: "700", fontSize: 11 },
    counterWrap: {
        position: "absolute",
        bottom: 6,
        right: 6,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "#16a34a",
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    counterBtn: { paddingHorizontal: 6, paddingVertical: 2 },
    counterTxt: { fontSize: 15, fontWeight: "800", color: "#16a34a" },
    qty: { fontSize: 13, fontWeight: "700", marginHorizontal: 6, color: "#111" },
    info: { paddingHorizontal: 2 },
    name: { fontSize: 12, fontWeight: "600", color: "#111" },
    meta: { fontSize: 10, color: "#6b7280", marginTop: 2 },
    price: { fontSize: 13, fontWeight: "700", color: "#16a34a", marginTop: 4 },
});
