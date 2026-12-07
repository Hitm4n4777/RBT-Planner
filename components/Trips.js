
import { View, Text } from "react-native";
import { styles } from "../styles/styles";

export default function Trips() {
  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>My Trips</Text>
      <Text style={styles.subtitle}>Organize your travels.</Text>
    </View>
  );
}
