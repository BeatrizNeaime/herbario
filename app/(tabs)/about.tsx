import Header from "@/components/header";
import ScreenWrapper from "@/components/screenWrapper";
import Typo from "@/components/typo";
import {scale} from "@/utils/styling";
import {StyleSheet, View} from "react-native";

const About = () => {
    return (
        <ScreenWrapper>
            <Header title="Sobre o Herbário"/>
            <View style={styles.content}>
                <Typo size={12}>
                    Este aplicativo foi desenvolvido apenas para fins educativos, baseado
                    no material &apos;Benzimento com Ervas: um guia prático&apos;, feito
                    por Eduardo Parmeggiani. O material foi adquirido legalmente, através
                    de compra em site online autorizado.
                </Typo>
                <Typo size={12}>
                    O Herbário tem como objetivo fornecer informações sobre plantas, suas
                    funções e aplicações. É uma ferramenta útil para aqueles interessados
                    práticas tradicionais de cura; e conta com rezas tradicionais para
                    cura utilizando as ervas adequadas.
                </Typo>
                <Typo size={12}>
                    Aplicativo desenvolvido por Beatriz Neaime.
                </Typo>
            </View>
        </ScreenWrapper>
    );
};

export default About;

const styles = StyleSheet.create({
    content: {
        marginTop: 20,
        gap: scale(5)
    },
});
