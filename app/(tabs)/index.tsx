import { View, Text, Button } from "react-native";
import { Link } from "expo-router";

export default function Home() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>FR Maps System</Text>

      <Link href="/map" asChild>
        <Button title="Open Map" />
      </Link>
    </View>
  );
}