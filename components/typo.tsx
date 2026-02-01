import { Colors } from "@/constants/theme";
import { TypoProps } from "@/types";
import { verticalScale } from "@/utils/styling";
import { Text } from "react-native";

const Typo = ({
  size,
  color = Colors.light.text,
  fontWeight = "400",
  children,
  style,
  isTitle = false,
  textProps = {},
}: TypoProps) => {
  let textStyle = {
    fontSize: size ? verticalScale(size) : verticalScale(18),
    fontFamily: isTitle ? "VictorMono-Bold" : "",
    color,
    fontWeight,
  };

  return (
    <Text style={[textStyle, style]} {...textProps}>
      {children}
    </Text>
  );
};

export default Typo;
