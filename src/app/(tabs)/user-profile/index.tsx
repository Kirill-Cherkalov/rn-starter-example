import { Pressable, Text, View } from "react-native";
import { useSignOut } from "src/entities/authorization";

export default function UserProfileScreen() {
  const signOut = useSignOut();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Pressable
        onPress={signOut}
        style={{ padding: 10, backgroundColor: "red", borderRadius: 10 }}
      >
        <Text style={{}}>Sign Out</Text>
      </Pressable>
    </View>
  );
}
