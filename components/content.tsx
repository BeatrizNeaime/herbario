import Typo from "@/components/typo";
import { PlantContentProps } from "@/types";
import { scale } from "@/utils/styling";
import { StyleSheet, View } from "react-native";

const Content = ({ title, content }: PlantContentProps) => {
  return (
    <View>
      <Typo
        isTitle={true}
        style={{ marginBottom: scale(8) }}
        color="#276842"
        size={14}
      >
        {title}
      </Typo>
      <Typo size={12} style={{ marginBottom: scale(20) }}>
        {content}
      </Typo>
    </View>
  );
};

export default Content;

const styles = StyleSheet.create({});
