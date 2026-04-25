import { Stack, useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Home() {
  const router = useRouter();

  async function hitApi() {
    const response = await fetch(
      `${process.env.EXPO_PUBLIC_API_URL}/api/hello`,
    );
    const data = await response.json();
    console.log("🚀 index.tsx -> #11 ~ data:", data);
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Button
              title="Generate"
              onPress={() => router.push("/generation")}
            />
          ),
        }}
      />

      <View style={styles.container}>
        <Text>Home</Text>
        <Button title="Hit API" onPress={hitApi} />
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
