import ScreenWrapper from "@/components/screenWrapper";
import {FlatList, StyleSheet, Text, View} from "react-native";
import Header from "@/components/header";
import {scale, verticalScale} from "@/utils/styling";
import Typo from "@/components/typo";
import blessings from "@/data/blessings.json";
import BlessingListItem from "@/components/blessings/blessingListItem";

const Blessings = () => {
  return (
    <ScreenWrapper>
      <Header title={"Benzimentos"}/>
        <View style={{ marginTop: verticalScale(5) }}>
            <Typo size={12}>
                Cada benzimento possui seu ritual e sua finalidade. Selecione uma das opções abaixp para obter mais detalhes.
            </Typo>
        </View>
        <View style={{ marginTop: verticalScale(5), height: "80%"}}>
            <FlatList
                data={blessings}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item, index }) => (
                    <BlessingListItem index={index} title={item.title} category={item.category} herbs={item.herbs} purpose={item.purpose} />
                )}
                showsVerticalScrollIndicator={true}
            />
        </View>
    </ScreenWrapper>
  );
};

export default Blessings;

const styles = StyleSheet.create({});
