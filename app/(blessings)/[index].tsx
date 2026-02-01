import {ScrollView, StyleSheet, Text, View} from 'react-native'
import React from 'react'
import {useLocalSearchParams} from "expo-router";
import ScreenWrapper from "@/components/screenWrapper";
import blessings from "@/data/blessings.json"
import Header from "@/components/header";
import Content from "@/components/content";
import ContentDivider from "@/components/contentDivider";
import Divider from "@/components/divider";
import Typo from "@/components/typo";
import {scale} from "@/utils/styling";
import {Colors} from "@/constants/theme";

const BlessingInfo = () => {
    const {index} = useLocalSearchParams();
    const blessingInfo = blessings[Number(index)];
    return (
        <ScreenWrapper>
            <Header title={blessingInfo.title}/>
            <ContentDivider text={blessingInfo.category}/>

            <ScrollView style={{
                marginBottom: scale(4)
            }}>
                <Content title={"Ervas"} content={blessingInfo.herbs.join(', ')}/>
                <Content title={"Propósito"} content={blessingInfo.purpose}/>
                <Content title={"Preparativos"} content={blessingInfo.preparation}/>

                <Divider style={{marginBottom: scale(8)}}/>

                <Typo isTitle={true} size={16} color={Colors.light.green}>
                    Reza/oração
                </Typo>

                {blessingInfo.prayers.map((item, index) => (
                    <Content title={item.name} content={item.prayer} key={index}/>
                ))}

                <Divider style={{marginBottom: scale(8)}}/>

                <Content title={"Gestual"} content={blessingInfo.gesture}/>
                <Content title={"Encerramento e Descarte"} content={blessingInfo.closure}/>

            </ScrollView>
        </ScreenWrapper>
    )
}
export default BlessingInfo
