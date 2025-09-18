import React, { useMemo } from "react";
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    Pressable,
} from "react-native";
import { useCartStore } from "../store/cartStore";

// Works for both local (require) and remote (URL) images
const getImageSource = (img) => (typeof img === "string" ? { uri: img } : img);

export default function CartScreen({ navigation }) {
    const { items, increment, decrement, removeFromCart, clearCart, totalPrice } = useCartStore();

    // subtotal from store
    const subTotal = useMemo(() => totalPrice(), [items]);

    // simple fee logic (tweak as you like)
    const convenienceFee = items.length > 0 ? 15 : 0;
    const deliveryFee = subTotal >= 299 || items.length === 0 ? 0 : 25;
    const grandTotal = subTotal + convenienceFee + deliveryFee;

    const renderItem = ({ item }) => (
        <View style={styles.row}>
            <Image source={getImageSource(item.image)} style={styles.image} />
            <View style={{ flex: 1 }}>
                <Text style={styles.name} numberOfLines={1}>
                    {item.title || item.name}
                </Text>
                {item.category && (
                    <Text style={styles.meta} numberOfLines={1}>
                        {item.category}
                    </Text>
                )}

                <Text style={styles.price}>
                    ₹{item.price} <Text style={styles.xQty}>× {item.qty}</Text>
                </Text>

                <View style={styles.controls}>
                    <Pressable onPress={() => decrement(item.id)} style={styles.qtyBtn}>
                        <Text style={styles.qtyBtnTxt}>−</Text>
                    </Pressable>
                    <Text style={styles.qtyTxt}>{item.qty}</Text>
                    <Pressable onPress={() => increment(item.id)} style={styles.qtyBtn}>
                        <Text style={styles.qtyBtnTxt}>＋</Text>
                    </Pressable>

                    <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.removeBtn}>
                        <Text style={styles.removeTxt}>Remove</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <Text style={styles.lineTotal}>₹{(item.price * item.qty).toFixed(2)}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Your Cart</Text>

            {items.length === 0 ? (
                <View style={styles.emptyWrap}>
                    <Text style={styles.emptyTxt}>Your cart is empty</Text>
                    <TouchableOpacity
                        style={styles.shopBtn}
                        onPress={() => navigation?.navigate?.("Home")}
                    >
                        <Text style={styles.shopBtnTxt}>Shop now</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <>
                    <FlatList
                        data={items}
                        keyExtractor={(item) => String(item.id)}
                        renderItem={renderItem}
                        contentContainerStyle={{ paddingBottom: 160 }}
                        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
                    />

                    {/* Bill summary (above footer) */}
                    <View style={styles.summaryCard}>
                        <View style={styles.summaryRow}>
                            <Text style={styles.sumLabel}>Sub-total</Text>
                            <Text style={styles.sumValue}>₹{subTotal.toFixed(2)}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.sumLabel}>Convenience fee</Text>
                            <Text style={styles.sumValue}>₹{convenienceFee.toFixed(2)}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.sumLabel}>Delivery</Text>
                            <Text style={[styles.sumValue, deliveryFee === 0 && styles.free]}>
                                {deliveryFee === 0 ? "FREE" : `₹${deliveryFee.toFixed(2)}`}
                            </Text>
                        </View>
                        <View style={styles.separator} />
                        <View style={styles.summaryRow}>
                            <Text style={styles.totalLabel}>Total</Text>
                            <Text style={styles.totalValue}>₹{grandTotal.toFixed(2)}</Text>
                        </View>
                    </View>

                    {/* Sticky checkout bar */}
                    <View style={styles.footer}>
                        <View>
                            <Text style={styles.footerTotalLabel}>To pay</Text>
                            <Text style={styles.footerTotal}>₹{grandTotal.toFixed(2)}</Text>
                        </View>
                        <TouchableOpacity
                            style={styles.checkoutBtn}
                            onPress={() => {
                                // hook your payment/checkout flow here
                                alert("Checkout flow here");
                            }}
                        >
                            <Text style={styles.checkoutTxt}>Proceed to Checkout</Text>
                        </TouchableOpacity>
                    </View>
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, paddingHorizontal: 16, paddingTop: 8, backgroundColor: "#fff" },
    header: { fontSize: 22, fontWeight: "800", marginBottom: 12 },

    row: {
        flexDirection: "row",
        backgroundColor: "#f8f8f8",
        padding: 12,
        borderRadius: 12,
        alignItems: "center",
    },
    image: { width: 64, height: 64, borderRadius: 8, marginRight: 12, resizeMode: "contain", backgroundColor: "#fff" },
    name: { fontSize: 15, fontWeight: "700", color: "#111" },
    meta: { fontSize: 12, color: "#6b7280", marginTop: 2 },
    price: { color: "#16a34a", marginTop: 6, fontWeight: "700" },
    xQty: { color: "#374151", fontWeight: "600" },

    controls: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 10 },
    qtyBtn: {
        width: 32,
        height: 32,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#d1d5db",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#fff",
    },
    qtyBtnTxt: { fontSize: 18, fontWeight: "800", color: "#111" },
    qtyTxt: { minWidth: 28, textAlign: "center", fontSize: 16, fontWeight: "700" },

    removeBtn: { marginLeft: 8, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, backgroundColor: "#ef4444" },
    removeTxt: { color: "#fff", fontWeight: "700" },

    lineTotal: { fontSize: 14, fontWeight: "800", color: "#111", marginLeft: 8 },

    summaryCard: {
        backgroundColor: "#fff",
        padding: 14,
        borderRadius: 12,
        marginTop: 12,
        borderWidth: 1,
        borderColor: "#f0f0f0",
    },
    summaryRow: { flexDirection: "row", justifyContent: "space-between", marginVertical: 4 },
    sumLabel: { fontSize: 14, color: "#374151" },
    sumValue: { fontSize: 14, color: "#111" },
    free: { color: "#16a34a", fontWeight: "800" },
    separator: { height: 1, backgroundColor: "#eee", marginVertical: 8 },
    totalLabel: { fontSize: 16, fontWeight: "800" },
    totalValue: { fontSize: 16, fontWeight: "800" },

    footer: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        borderTopWidth: 1,
        borderTopColor: "#eee",
        backgroundColor: "#fff",
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",

        // subtle shadow like Zepto
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 8,
    },
    footerTotalLabel: { fontSize: 12, color: "#6b7280" },
    footerTotal: { fontSize: 18, fontWeight: "800", color: "#111" },

    checkoutBtn: {
        backgroundColor: "#16a34a",
        paddingHorizontal: 18,
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: "center",
    },
    checkoutTxt: { color: "#fff", fontWeight: "700", fontSize: 15 },

    emptyWrap: { flex: 1, alignItems: "center", justifyContent: "center" },
    emptyTxt: { fontSize: 16, color: "#6b7280", marginBottom: 12 },
    shopBtn: {
        backgroundColor: "#16a34a",
        paddingHorizontal: 18,
        paddingVertical: 10,
        borderRadius: 10,
    },
    shopBtnTxt: { color: "#fff", fontWeight: "700" },
});
