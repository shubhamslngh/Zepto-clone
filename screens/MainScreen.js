import React, { useEffect, useMemo, useState } from "react";
import { View, ActivityIndicator, Text, StyleSheet } from "react-native";
import Header from "../components/global/header";
import BannerSlider from "../components/BannerSlider";
import CategoryChips from "../components/CategoryChips";

export default function MainScreen({ navigation }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // fetch products from API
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

    // build categories dynamically
    const categories = useMemo(() => {
        const set = new Set(products.map((p) => p.category));
        return Array.from(set);
    }, [products]);

    if (loading) {
        return (
            <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
                <ActivityIndicator size="large" color="#16a34a" />
                <Text>Loading...</Text>
            </View>
        );
    }

    // sample banners (you can fetch from API or use local require)
    const banners = [
        {
            id: 1,
            image: "https://cdn.zeptonow.com/production/tr:w-912,ar-912-570,pr-true,f-auto,q-80/inventory/banner/bce8ffaf-9f99-45e1-8aa0-13868d634c15-33b04478-e549-4789-a977-6480ba4354c8",
            category: "electronics",
            title: "Best of Electronics",
        },
        {
            id: 2,
            image: "https://cdn.zeptonow.com/production/tr:w-912,ar-912-570,pr-true,f-auto,q-80/inventory/banner/ecd71b56-c0f2-421c-9f76-2f566acc7adb-58db258f-e085-40ea-a8a1-f4dd692dd1de",
            category: "jewelery",
            title: "Trendy Jewellery",
        },
        {
            id: 3,
            image: "https://cdn.zeptonow.com/production/tr:w-656,ar-656-320,pr-true,f-auto,q-80/inventory/banner/4886843c-efcf-4f11-8bd0-e05555250ec1.png",
            category: "men's clothing",
            title: "Men’s Fashion",
        },
        {
            id: 4,
            image: "https://cdn.zeptonow.com/production/tr:w-912,ar-912-570,pr-true,f-auto,q-80/inventory/banner/2c708a8d-a59d-48b8-b3ab-9cfe1edbb61d-78c65cd7-458a-4124-bc37-f3e61444e871",
            category: "women's clothing",
            title: "Women’s Collection",
        },
    ];

    const handleCategorySelect = (cat) => {
        navigation.navigate("Home", { selectedCategory: cat });
    };

    return (
        <View style={styles.container}>
            <Header navigation={navigation} /> 
            <BannerSlider banners={banners} onPressCategory={handleCategorySelect} />
            <CategoryChips
                categories={categories}
                activeCat={null}
                onSelect={(cat) => handleCategorySelect(cat)}
            />
            <BannerSlider banners={banners.slice(3)} onPressCategory={handleCategorySelect} />
            
            <BannerSlider banners={banners.slice(2,3)} onPressCategory={handleCategorySelect} />

            {/* Categories */}
         
        </View>
    );
}
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 0 },
});
