import Divider from "@/components/divider";
import Header from "@/components/header";
import Content from "@/components/content";
import ScreenWrapper from "@/components/screenWrapper";
import Typo from "@/components/typo";
import {Colors} from "@/constants/theme";
import plants from "@/data/plants.json";
import {scale} from "@/utils/styling";
import {useLocalSearchParams} from "expo-router";
import {FlatList, ScrollView, StyleSheet, View} from "react-native";
import {Ionicons} from "@expo/vector-icons";
import SafetyItem from "@/components/plants/safetyItem";
import ContentDivider from "@/components/contentDivider";

const PlantInfo = () => {
    const {index} = useLocalSearchParams();
    const plant = plants[Number(index)];

    if (!plant) {
        return (
            <ScreenWrapper style={{
                alignItems: "center",
                justifyContent: "center",
            }}>
                <Typo isTitle={true} color={Colors.light.green}>
                    Ops! Planta não encontrada
                </Typo>
            </ScreenWrapper>
        )
    }

    return (
        <ScreenWrapper>
            <Header title={plant.name} subtitle={plant.scientific_name}/>
            <ScrollView
                contentContainerStyle={{
                    paddingBottom: scale(24),
                }}
                showsVerticalScrollIndicator={true}>

                <ContentDivider text={plant.subtitle}/>

                {plant.content && plant?.content.map((item, index) => (
                    <Content title={item.title} content={item.content} key={index}/>
                ))}

                {plant.safety && <Divider style={{marginTop: scale(4), marginBottom: scale(8)}}/>}

                {plant.safety && <View style={{
                    flexDirection: "row",
                    width: "100%",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    gap: scale(5),
                    marginBottom: scale(8)
                }}>
                    <Ionicons name="warning-outline" size={14} color="red"/>
                    <Typo
                        size={14}
                        isTitle={true}
                        color={Colors.dark.mediumGreen}
                    >
                        Ficha de Segurança
                    </Typo>
                </View>}

                {plant.safety && plant?.safety.map((item, index) => (
                    <SafetyItem text={item.content} title={item.title} color={item.titleColor} key={index}/>
                ))}

            </ScrollView>
        </ScreenWrapper>
    );
};

export default PlantInfo;

const styles = StyleSheet.create({});
