
import { View, Text } from "react-native";
import { styles } from "../styles/styles";

export default function Tasks() {
  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>My Tasks</Text>
      <Text style={styles.subtitle}>Keep track of your tasks.</Text>
    </View>
  );
}
