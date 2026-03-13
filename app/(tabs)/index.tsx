import { StyleSheet, Text, useColorScheme, View } from "react-native";

export default function ThemeScreen() {
  const colorScheme = useColorScheme();

  const themeTextStyle = colorScheme === "light" ? styles.lightThemeText : styles.darkThemeText;
  const themeContainerStyle = colorScheme === "light" ? styles.lightContainer : styles.darkContainer;

  return (
    <View style={[styles.container, themeContainerStyle]}>
      <Text style={[styles.text, themeTextStyle]}>Current Theme: {colorScheme}</Text>
      <Text style={[styles.subText, themeTextStyle]}>Try changing your device's appearance settings!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  lightContainer: {
    backgroundColor: "#ffffff",
  },
  darkContainer: {
    backgroundColor: "#242c40",
  },
  text: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subText: {
    fontSize: 16,
  },
  lightThemeText: {
    color: "#242c40",
  },
  darkThemeText: {
    color: "#ffffff",
  },
});
