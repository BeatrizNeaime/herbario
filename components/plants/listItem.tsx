import Typo from "@/components/typo";
import { Colors } from "@/constants/theme";
import { ListItemProps } from "@/types";
import { scale, verticalScale } from "@/utils/styling";
import { FontAwesome6 } from "@expo/vector-icons";
import { Href, router } from "expo-router";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

const ListItem = ({ index, data: plant }: ListItemProps) => {
  const handlePress = (index: number) => {
    const href: Href = {
      pathname: "/(plants)/[index]",
      params: { index: index.toString() },
    };
    router.push(href);
  };

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 70).damping(14)}
      style={styles.listItem}
    >
      <TouchableOpacity
        style={{
          width: "100%",
          height: "100%",
        }}
        onPress={() => handlePress(plant.index)}
      >
        <Typo
          size={14}
          color={Colors.light.green}
          style={{ fontFamily: "VictorMono-Bold" }}
        >
          {plant.index + 1}. {plant.name}
        </Typo>
        <Typo size={10}>{plant.subtitle}</Typo>
        <View
          style={{
            position: "absolute",
            right: scale(15),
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
  );
};

export default ListItem;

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
