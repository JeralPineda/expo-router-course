import { Stack, useRouter } from "expo-router";
import { useState } from "react";
import { Text, View, StyleSheet, Pressable } from "react-native";

export default function Generation() {
  const router = useRouter();

  const [showTabarView, setShowTabarView] = useState(false);

  return (
    <>
      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Button onPress={() => router.back()} icon="trash" />
      </Stack.Toolbar>

      <Stack.Toolbar placement="bottom">
        <Stack.Toolbar.Button onPress={() => {}} icon="square.and.arrow.up" />
        <Stack.Toolbar.Button
          onPress={() => setShowTabarView((prev) => !prev)}
          icon="info"
          hidden={showTabarView}
        />

        <Stack.Toolbar.Spacer />

        <Stack.Toolbar.View hidden={!showTabarView}>
          <Pressable
            style={styles.button}
            onPress={() => setShowTabarView(!showTabarView)}
          >
            <Text>Show details</Text>
          </Pressable>
        </Stack.Toolbar.View>

        <Stack.Toolbar.Spacer />

        <Stack.Toolbar.Button onPress={() => {}} icon="trash" />
      </Stack.Toolbar>

      <View style={styles.container}>
        <Text>Generation</Text>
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
  button: {
    alignItems: "center",
    justifyContent: "center",
    width: 200,
    height: 40,
  },
});
