import Header from "@/components/header";
import ScreenWrapper from "@/components/screenWrapper";
import Typo from "@/components/typo";
import {Colors} from "@/constants/theme";
import {HomeOptions} from "@/types";
import {scale, verticalScale} from "@/utils/styling";
import {
    Entypo,
    FontAwesome6,
    MaterialCommunityIcons, MaterialIcons,
} from "@expo/vector-icons";
import {router} from "expo-router";
import {StyleSheet, TouchableOpacity, View} from "react-native";
import Animated, {FadeInDown} from "react-native-reanimated";

const Home = () => {
    const homeOptions: HomeOptions[] = [
        {
            title: "Plantas",
            icon: <Entypo name="leaf" size={24} color={Colors.dark.mediumGreen}/>,
            bgColor: Colors.light.white,
            routeName: "/(plants)/home",
        },
        {
            title: "Benzimentos",
            icon: (
                <MaterialCommunityIcons
                    name="cross"
                    size={24}
                    color={Colors.dark.mediumGreen}
                />
            ),
            bgColor: Colors.light.white,
            routeName: "/(blessings)/home",
        },
        {
            title: "Glossário",
            icon: (<MaterialIcons name="translate" size={24} color={Colors.dark.mediumGreen} />),
            bgColor: Colors.light.white,
            routeName: "/(tabs)/glossary"
        },
        {
            title: "Sobre o Herbário",
            icon: (
                <Entypo
                    name="info-with-circle"
                    size={24}
                    color={Colors.dark.mediumGreen}
                />
            ),
            bgColor: Colors.light.white,
            routeName: "/(tabs)/about",
        },
    ];

    const handlePress = (route: any) => {
        if (route) {
            router.push(route);
        }
    };

    return (
        <ScreenWrapper>
            <Header title="Herbário"/>
            <View style={{marginTop: verticalScale(5)}}>
                <Typo size={12}>
                    Selecione uma das opções no menu inferior para começar
                </Typo>

                {homeOptions.map((option, index) => (
                    <Animated.View
                        entering={FadeInDown.delay(index * 70).damping(14)}
                        key={index}
                        style={styles.listItem}
                    >
                        <TouchableOpacity
                            style={{
                                flexDirection: "row",
                                alignItems: "center",
                                gap: scale(10),
                                width: "100%",
                                height: "100%",
                            }}
                            onPress={() => handlePress(option.routeName)}
                        >
                            <View style={styles.listIcon}>{option.icon}</View>
                            <Typo size={14} fontWeight={"500"}>
                                {option.title}
                            </Typo>
                            <View
                                style={{
                                    position: "absolute",
                                    right: scale(15),
                                }}
                            >
                                <FontAwesome6 name="caret-right" size={24} color="black"/>
                            </View>
                        </TouchableOpacity>
                    </Animated.View>
                ))}
            </View>
        </ScreenWrapper>
    );
};

export default Home;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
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
    listIcon: {
        alignItems: "center",
        justifyContent: "center",
        borderCurve: "continuous",
    },
});
