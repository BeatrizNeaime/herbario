import { Colors } from "@/constants/theme";
import { HeaderProps } from "@/types";
import { StyleSheet, View } from "react-native";
import Typo from "./typo";

const Header = ({ title = "", subtitle = "", style }: HeaderProps) => {
  return (
    <View style={[styles.header, style]}>
      {title && (
        <Typo
          size={25}
          style={{ fontFamily: "VictorMono-Bold", color: Colors.light.green }}
        >
          {title}
        </Typo>
      )}
      {subtitle && <Typo size={9}>{subtitle}</Typo>}
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    gap: 0,
  },
});
