import { Stack } from "expo-router";
import { Text, View, StyleSheet, Button } from "react-native";

export default function Profile() {
  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => <Button title="Edit" onPress={() => {}} />,
        }}
      />

      <View style={styles.container}>
        <Text>Profile</Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
