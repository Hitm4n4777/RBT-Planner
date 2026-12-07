import { View, Text } from "react-native";
import { styles } from "../styles/styles";

export default function Calendar() {
  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>Calendar</Text>
      <Text style={styles.subtitle}>Keep track of important dates.</Text>
    </View>
  );
}
