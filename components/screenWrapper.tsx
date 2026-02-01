import { Colors } from "@/constants/theme";
import { ScreenWrapperProps } from "@/types";
import { scale } from "@/utils/styling";
import { StatusBar, StyleSheet, View } from "react-native";

const ScreenWrapper = ({ style, children }: ScreenWrapperProps) => {
  return (
    <View style={[styles.container, style]}>
      <StatusBar barStyle="dark-content" />
      {children}
    </View>
  );
};

export default ScreenWrapper;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.light.gray,
    paddingTop: 45,
    flex: 1,
    paddingHorizontal: scale(20),
  },
});
