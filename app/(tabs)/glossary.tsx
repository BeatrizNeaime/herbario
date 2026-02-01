import {FlatList, StyleSheet, Text, View} from 'react-native'
import React from 'react'
import ScreenWrapper from "@/components/screenWrapper";
import Header from "@/components/header";
import glossary from "@/data/glossary.json"
import Animated, {FadeInDown} from "react-native-reanimated";
import {scale, verticalScale} from "@/utils/styling";
import {Colors} from "@/constants/theme";
import Typo from "@/components/typo";

const Glossary = () => {
    return (
        <ScreenWrapper>
            <Header title={"Glossário"}/>
            <Typo size={12}>
                Aqui você encontra os significados dos termos usados no benzimento
                com ervas, um saber ancestral que conecta palavra, intenção e
                espiritualidade.
            </Typo>
            <View style={{marginTop: verticalScale(5), height: "80%"}}>
                <FlatList
                    data={glossary}
                    showsVerticalScrollIndicator={true}
                    keyExtractor={(item) => item.name}
                    renderItem={({item, index}) => (
                        <Animated.View
                            entering={FadeInDown.delay(index * 70).damping(14)}
                            style={styles.container}
                        >
                            <Typo isTitle={true} size={14} color={Colors.light.green}>
                                {index + 1}. {item.name}
                            </Typo>

                            <Typo size={12}>
                                {item.meaning}
                            </Typo>
                        </Animated.View>

                    )}
                    style={{marginBottom: scale(8)}}
                />
            </View>
        </ScreenWrapper>
    )
}
export default Glossary
const styles = StyleSheet.create({
    container: {
        marginTop: verticalScale(20),
        backgroundColor: Colors.light.white,
        paddingHorizontal: verticalScale(15),
        paddingVertical: verticalScale(10),
        borderRadius: verticalScale(10),
        gap: verticalScale(10),
        position: "relative",
    },
})
