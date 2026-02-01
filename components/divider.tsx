import {DividerProps} from "@/types";
import { StyleSheet, View } from "react-native";
import {scale} from "@/utils/styling";

const Divider = ({ style }: DividerProps) => {
  return <View style={[styles.container, style]}></View>;
};

export default Divider;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: scale(1),
    backgroundColor: "#dedbd3",
  },
});
