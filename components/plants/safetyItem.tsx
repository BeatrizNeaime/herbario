import {StyleSheet, Text, View} from 'react-native'
import React from 'react'
import {SafetyItemProps} from "@/types";
import Typo from "@/components/typo";
import {scale} from "@/utils/styling";

const SafetyItem = ({title = "", text, color = ""}: SafetyItemProps) => {
    return (
        <Typo size={12} style={styles.container}>
            {title && <Typo isTitle={true} color={color} size={12}>{title}: </Typo>}
            {text}
        </Typo>
    )
}
export default SafetyItem
const styles = StyleSheet.create({
    container: {
        marginBottom: scale(5)
    }
})
