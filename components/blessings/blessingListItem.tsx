import {StyleSheet, Text, TouchableOpacity, View} from 'react-native'
import React from 'react'
import Animated, {FadeInDown} from "react-native-reanimated";
import {scale, verticalScale} from "@/utils/styling";
import {Colors} from "@/constants/theme";
import {BlessingListProps} from "@/types";
import Typo from "@/components/typo";
import {FontAwesome6} from "@expo/vector-icons";
import {Href, router} from "expo-router";

const BlessingListItem = ({index, title, category, herbs, purpose}: BlessingListProps) => {

    const handlePress = (index: number) => {
        const href: Href = {
            pathname: "/(blessings)/[index]",
            params: {index: index.toString()}
        }

        router.push(href);
    }

    return (
        <Animated.View
            entering={FadeInDown.delay(index * 70).damping(14)}
            key={1}
            style={styles.listItem}
        >
            <TouchableOpacity
                style={{
                    width: "100%",
                    height: "100%",
                }}
                onPress={() => handlePress(index)}
            >
                <Typo size={8}>
                    {category}
                </Typo>

                <Typo size={14} color={Colors.light.green} isTitle={true}>
                    {title}
                </Typo>

                <Typo size={10}>
                    {herbs.length > 1 ? "Ervas" : "Erva"}: {herbs.join(", ")}
                </Typo>

                <Typo size={10}>
                    Finalidade: {purpose}
                </Typo>

                <View
                    style={{
                        position: "absolute",
                        right: scale(5),
                        top: "25%",
                    }}
                >
                    <FontAwesome6
                        name="caret-right"
                        size={24}
                        color={Colors.dark.green}
                    />
                </View>
            </TouchableOpacity>
        </Animated.View>
    )
}
export default BlessingListItem
const styles = StyleSheet.create({
    listItem: {
        marginTop: verticalScale(20),
        backgroundColor: Colors.light.white,
        paddingHorizontal: verticalScale(15),
        paddingVertical: verticalScale(10),
        borderRadius: verticalScale(10),
        display: "flex",
        flexDirection: "row",
        gap: verticalScale(10),
        position: "relative",
    },
})
