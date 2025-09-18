import React, { useEffect, useMemo, useState } from "react";
import { View, FlatList, ActivityIndicator, Text, StyleSheet } from "react-native";
import { useCartStore } from "../store/cartStore";

import ProductCardGrid from "../components/ProductCardGrid";
import CategoryChips from "../components/CategoryChips";
import { Dimensions } from "react-native";
const { width } = Dimensions.get("window");
const SIDEBAR_WIDTH = 70;


export default function HomeScreen({ navigation, route }) {
    const addToCart = useCartStore((s) => s.addToCart);

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // 👇 get preselected category if passed
    const { selectedCategory } = route.params || {};
    const [activeCat, setActiveCat] = useState(selectedCategory || "All");

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching products:", err);
                setLoading(false);
            });
    }, []);

    const categories = useMemo(() => {
        const set = new Set(products.map((p) => p.category));
        return ["All", ...Array.from(set)];
    }, [products]);

    const filtered = useMemo(
        () =>
            activeCat === "All"
                ? products
                : products.filter((p) => p.category === activeCat),
        [activeCat, products]
    );

    if (loading) {
        return (
            <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
                <ActivityIndicator size="large" color="#16a34a" />
                <Text>Loading products...</Text>
            </View>
        );
    }

    return (

        <View style={styles.container}>
            <View style={styles.row}>
                {/* Sidebar categories */}
                <View style={styles.sidebar}>
                    <CategoryChips
                        categories={categories}
                        activeCat={activeCat}
                        onSelect={setActiveCat}
                        orientation="vertical"
                    />
                </View>

                {/* Products grid */}
                <View style={styles.products}>
                    <FlatList
                        data={filtered}
                        keyExtractor={(item) => String(item.id)}
                        numColumns={2}
                        columnWrapperStyle={{ justifyContent: "space-between" }}
                        contentContainerStyle={{ paddingVertical: 10 }}
                        renderItem={({ item }) => (
                            <ProductCardGrid
                                product={item}
                                containerWidth={width - SIDEBAR_WIDTH} // 👈 FIX
                                onPress={(p) => navigation.navigate("Product", { product: p })}
                                onAdd={(p) => addToCart(p, 1)}
                            />
                        )}
                    />
                </View>
            </View>
        </View>

    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff" },
    row: { flex: 1, flexDirection: "row" },
    sidebar: {
        width: 70, // fixed sidebar width
        borderRightWidth: 1,
        borderRightColor: "#e5e7eb",
        backgroundColor: "#fafafa",
    },
    products: { flex: 1, paddingHorizontal: 12 },
});
