import Loading from "@/components/loading";
import ScreenWrapper from "@/components/screenWrapper";
import Typo from "@/components/typo";
import { Colors } from "@/constants/theme";
import { useFonts } from "expo-font";
import { router } from "expo-router";
import { useEffect } from "react";
import { StyleSheet } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

export default function Index() {
  const [fontsLoaded] = useFonts({
    "VictorMono-Bold": require("@/assets/fonts/VictorMono-Bold.otf"),
  });

  useEffect(() => {
    setTimeout(() => {
      router.push("/(tabs)/home");
    }, 2000);
  }, []);

  if (!fontsLoaded) {
    return <Loading />;
  }

  return (
    <ScreenWrapper style={styles.container}>
      <Animated.View entering={FadeIn.duration(1000)}>
        <Typo
          size={30}
          color={Colors.light.white}
          style={{ fontFamily: "VictorMono-Bold" }}
        >
          Herbário
        </Typo>
      </Animated.View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.dark.green,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
