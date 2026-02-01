import Header from "@/components/header";
import ListItem from "@/components/plants/listItem";
import ScreenWrapper from "@/components/screenWrapper";
import Typo from "@/components/typo";
import { Colors } from "@/constants/theme";
import plants from "@/data/plants.json";
import { verticalScale } from "@/utils/styling";
import { router } from "expo-router";
import { FlatList, StyleSheet, View } from "react-native";

const Home = () => {
  const handlePress = (route: any) => {
    if (route) {
      router.push(route);
    }
  };
  return (
    <ScreenWrapper>
      <Header title="Plantas" />
      <View style={{ marginTop: verticalScale(5) }}>
        <Typo size={12}>
          Cada folha, ramo ou flor carrega uma energia específica, capaz de
          mexer com as energias do nosso corpo, mente e espírito, afastando
          “mau-olhado”, inveja e outras cargas negativas. Selecione uma das
          opções abaixo para ver detalhes sobre a planta e seus benefícios.
        </Typo>
      </View>
      <View style={{ marginTop: verticalScale(5), height: "80%" }}>
        <FlatList
          data={plants}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <ListItem data={{ ...item }} index={index} />
          )}
          showsVerticalScrollIndicator={true}
        />
      </View>
    </ScreenWrapper>
  );
};

export default Home;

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
});
