import React from "react";
import { View, Image, TouchableOpacity, FlatList, StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export default function BannerSlider({ banners, onPressCategory }) {
    return (
        <FlatList
            data={banners}
            keyExtractor={(item) => String(item.id)}
            horizontal
            showsHorizontalScrollIndicator={false}
            pagingEnabled
            snapToAlignment="center"
            decelerationRate="fast"
            contentContainerStyle={{ paddingHorizontal: 12 }}
            renderItem={({ item }) => (
                <TouchableOpacity
                    activeOpacity={0.9}
                    style={styles.card}
                    onPress={() => onPressCategory(item.category)}
                >
                    <Image source={{ uri: item.image }} style={styles.image} />
                </TouchableOpacity>
            )}
        />
    );
}

const styles = StyleSheet.create({
    card: {
        width: width - 40, // margin on both sides
        marginRight: 12,
        borderRadius: 16,
        overflow: "hidden",
        backgroundColor: "#fff",
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 6,
        elevation: 4,
    },
    image: {
        width: "100%",
        height: 180, // fixed height but maintains ratio due to resizeMode
        resizeMode: "cover",
    },
});
