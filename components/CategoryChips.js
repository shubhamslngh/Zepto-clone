import React from "react";
import { ScrollView, TouchableOpacity, Text, StyleSheet, View } from "react-native";

export default function CategoryChips({ categories, activeCat, onSelect, orientation = "horizontal" }) {
    const isHorizontal = orientation === "horizontal";

    return (
        <ScrollView
            horizontal={isHorizontal}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[
                isHorizontal ? styles.catRowH : styles.catRowV,
            ]}
        >
            {categories.map((c) => {
                const active = c === activeCat;
                return (
                    <TouchableOpacity
                        key={c}
                        onPress={() => onSelect(c)}
                        style={[
                            styles.chip,
                            isHorizontal ? styles.chipH : styles.chipV,
                            active && styles.chipActive,
                        ]}
                    >
                        <Text
                            style={[styles.chipText, active && styles.chipTextActive]}
                            numberOfLines={2}
                        >
                            {c}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    catRowH: {
        paddingVertical: 12,
        paddingHorizontal: 4,
        gap: 12,
    },
    // Vertical column
    catRowV: {
        flexDirection: "column",
        paddingVertical: 8,
        paddingHorizontal: 8,
        gap: 12,
    },

    chip: {
        borderWidth: 1,
        borderColor: "#e5e7eb",
        backgroundColor: "#fff",
        justifyContent: "center",
        alignItems: "center",
        padding: 6,
        borderRadius: 8,
    },
    chipH: {
        width: 80,
        height: 80,
        borderRadius: 40,
    },
    chipV: {
        width: "100%",
        height: 48,
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
    },
    chipActive: { backgroundColor: "#16a34a", borderColor: "#16a34a" },
    chipText: {
        fontSize: 12,
        color: "#111827",
        fontWeight: "600",
        textAlign: "center",
        flexWrap: "wrap",         // allow wrapping
        includeFontPadding: false, // cleaner spacing
    },

    chipTextActive: { color: "#fff" },
});
