import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";

const ProductCardGrid = ({ product, onPress, onAdd, containerWidth }) => {
    const [qty, setQty] = useState(0);

    const CARD_WIDTH = (containerWidth - 36) / 2;
    // 36 = (12px left padding + 12px right padding + ~12 gap between cards)

    const handleAdd = () => {
        setQty(1);
        onAdd(product);
    };

    const increment = () => {
        setQty(qty + 1);
        onAdd(product);
    };

    const decrement = () => {
        if (qty > 1) {
            setQty(qty - 1);
            onAdd(product, -1);
        } else {
            setQty(0);
        }
    };

    return (
        <TouchableOpacity
            style={[styles.card, { width: CARD_WIDTH }]}
            activeOpacity={0.9}
            onPress={() => onPress(product)}
        >
            {/* Image with floating button */}
            <View style={styles.imgWrap}>
                <Image source={{ uri: product.image }} style={styles.image} />

                {qty === 0 ? (
                    <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
                        <Text style={styles.addTxt}>ADD</Text>
                    </TouchableOpacity>
                ) : (
                    <View style={styles.counterWrap}>
                        <TouchableOpacity onPress={decrement} style={styles.counterBtn}>
                            <Text style={styles.counterTxt}>−</Text>
                        </TouchableOpacity>
                        <Text style={styles.qty}>{qty}</Text>
                        <TouchableOpacity onPress={increment} style={styles.counterBtn}>
                            <Text style={styles.counterTxt}>＋</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>

            {/* Info */}
            <View style={styles.info}>
                <Text style={styles.name} numberOfLines={2}>{product.title}</Text>
                <Text style={styles.meta}>{product.category}</Text>
                <Text style={styles.price}>₹{product.price}</Text>
            </View>
        </TouchableOpacity>
    );
};

export default ProductCardGrid;

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 10,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 6,
        elevation: 3,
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
    image: { width: "90%", height: "90%", resizeMode: "contain" },
    addBtn: {
        position: "absolute",
        bottom: 6,
        right: 6,
        backgroundColor: "#16a34a",
        paddingVertical: 5,
        paddingHorizontal: 12,
        borderRadius: 6,
    },
    addTxt: { color: "#fff", fontWeight: "700", fontSize: 12 },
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
    counterTxt: { fontSize: 14, fontWeight: "800", color: "#16a34a" },
    qty: { fontSize: 13, fontWeight: "700", marginHorizontal: 6, color: "#111" },
    info: { paddingHorizontal: 2 },
    name: { fontSize: 12, fontWeight: "600", color: "#111" },
    meta: { fontSize: 11, color: "#6b7280", marginTop: 2 },
    price: { fontSize: 13, fontWeight: "700", color: "#16a34a", marginTop: 4 },
});
