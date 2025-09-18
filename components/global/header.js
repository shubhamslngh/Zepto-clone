import React from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import { useCartStore } from "../../store/cartStore";

export default function Header({ navigation }) {
    const count = useCartStore((s) => s.totalItems());

    return (
        <View style={styles.container}>
            {/* Delivery line */}
            <View style={styles.topRow}>
                <Text style={styles.deliveryTxt}>Deliver to</Text>
                <Text style={styles.locationTxt}> 📍 Mumbai, India</Text>
            </View>

            {/* Search + Cart row */}
            <View style={styles.searchRow}>
                <TextInput
                    placeholder="Search for fruits, groceries & more"
                    style={styles.searchInput}
                    placeholderTextColor="#6b7280"
                />

                <TouchableOpacity onPress={() => navigation.navigate("Cart")} style={styles.cartWrap}>
                    <Text style={styles.cartIcon}>🛒</Text>
                    {count > 0 && (
                        <View style={styles.badge}>
                            <Text style={styles.badgeTxt}>{count}</Text>
                        </View>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        paddingTop: 40, // status bar spacing
        paddingBottom: 12,
        backgroundColor: "#fff",
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
    },
    topRow: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
    deliveryTxt: { fontSize: 12, color: "#6b7280" },
    locationTxt: { fontSize: 13, fontWeight: "700", color: "#111", marginLeft: 4 },

    searchRow: { flexDirection: "row", alignItems: "center" },
    searchInput: {
        flex: 1,
        backgroundColor: "#f3f4f6",
        borderRadius: 8,
        paddingVertical: 8,
        paddingHorizontal: 12,
        fontSize: 14,
        color: "#111",
    },
    cartWrap: { marginLeft: 12, position: "relative" },
    cartIcon: { fontSize: 22 },
    badge: {
        position: "absolute",
        right: -6,
        top: -4,
        backgroundColor: "#16a34a",
        borderRadius: 10,
        minWidth: 18,
        paddingHorizontal: 5,
        alignItems: "center",
    },
    badgeTxt: { color: "#fff", fontSize: 11, fontWeight: "700" },
});
