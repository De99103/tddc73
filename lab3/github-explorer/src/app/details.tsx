
import { useLocalSearchParams, useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function DetailsScreen() {

  const router = useRouter();

  const { name, description, stars, language, forks } =
    useLocalSearchParams();

  return (
    <View style={{ flex: 1, padding: 40 }}>

      <Text style={{ fontSize: 24 }}>
        {name}
      </Text>

      <Text>{description}</Text>

      <Text>Stars: {stars}</Text>

      <Text>Language: {language}</Text>

      <Text>Forks: {forks}</Text>

      <Button
        title="Back"
        onPress={() => router.back()}
      />

    </View>
  );
}
