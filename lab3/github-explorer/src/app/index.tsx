import {
  View,
  Text,
  StyleSheet,
  Button,
  FlatList,
  Pressable,
} from "react-native";

import { useState } from "react";
import { useRouter } from "expo-router";

type Repository = {
  id: number;
  full_name: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  forks_count: number;
  created_at: string;
  updated_at: string;
  html_url: string;
};

export default function HomeScreen() {
  const router = useRouter();
  const [repositories, setRepositories] =
    useState<Repository[]>([]);

  const [language, setLanguage] = useState("Python");
  const [period, setPeriod] = useState("All time");

  const languages = [
    "Python",
    "JavaScript",
    "Kotlin",
    "Java",
    "TypeScript",
  ];

  const periods = [
    "Today",
    "Last 7 days",
    "Last 30 days",
    "All time",
  ];

  function getStartDate() {

    const date = new Date();

    if (period === "Today") {
      return date.toISOString().split("T")[0];
    }

    if (period === "Last 7 days") {
      date.setUTCDate(date.getUTCDate() - 7);
    }

    if (period === "Last 30 days") {
      date.setUTCDate(date.getUTCDate() - 30);
    }

    if (period === "All time") {
      return "";
    }

    return date.toISOString().split("T")[0];
  }

  
async function fetchRepositories() {
  try {
    let searchQuery = `language:${language}`;

    const startDate = getStartDate();

    if (startDate !== "") {
      searchQuery += ` created:>=${startDate}`;
    }

    const query = encodeURIComponent(searchQuery);

    const response = await fetch(
      `https://api.github.com/search/repositories?q=${query}&sort=stars&order=desc&per_page=10`
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    setRepositories(data.items);

  } catch (error) {
    console.error(error);
  }
}
  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        GitHub Explorer
      </Text>

      <Text style={styles.subtitle}>
        Discover popular GitHub repositories
      </Text>

      {/* Language selection */}

      <Text style={styles.label}>
        Select language
      </Text>

      <View style={styles.languageContainer}>

        {languages.map((lang) => (
          <Pressable
            key={lang}
            onPress={() => setLanguage(lang)}
            style={[
              styles.languageButton,
              language === lang && styles.selectedLanguage,
            ]}
          >
            <Text style={styles.languageText}>
              {lang}
            </Text>
          </Pressable>
        ))}

      </View>

      {/* Time interval selection */}

      <Text style={styles.label}>
        Time interval
      </Text>

      <View style={styles.languageContainer}>

        {periods.map((p) => (
          <Pressable
            key={p}
            onPress={() => setPeriod(p)}
            style={[
              styles.languageButton,
              period === p && styles.selectedLanguage,
            ]}
          >
            <Text style={styles.languageText}>
              {p}
            </Text>
          </Pressable>
        ))}

      </View>

      {/* Fetch button */}

      <Button
        title="Fetch repositories"
        onPress={fetchRepositories}
      />


      {/* Repository list */}

      <FlatList
        style={styles.list}
        data={repositories}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/details",
                params: {
                  name: item.full_name,
                  description: item.description || "No description",
                  stars: item.stargazers_count.toString(),
                  language: item.language || "Unknown",
                  forks: item.forks_count.toString(),
                  created: item.created_at,
                  updated: item.updated_at,
                  url: item.html_url,
                },
              })
            }
          >
            <Text style={styles.repoName}>
              {item.full_name}
            </Text>

            <Text style={styles.description}>
              {item.description}
            </Text>

            <Text style={styles.stars}>
              ⭐ {item.stargazers_count}
            </Text>

            <Text style={styles.language}>
              {item.language}
            </Text>

          </Pressable>
        )}
      />


    </View>
  );


}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 80,
    backgroundColor: "#0D1117",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  subtitle: {
    fontSize: 16,
    color: "#8B949E",
    marginTop: 10,
    marginBottom: 20,
  },

  list: {
    marginTop: 20,
  },

  card: {
    backgroundColor: "#161B22",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#30363D",
  },

  repoName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#58A6FF",
    marginBottom: 8,
  },

  description: {
    fontSize: 14,
    color: "#8B949E",
    marginBottom: 12,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },

  stars: {
    fontSize: 14,
    color: "#E3B341",
  },

  language: {
    fontSize: 14,
    color: "#8B949E",
  },

  label: {
    color: "#FFFFFF",
    fontSize: 16,
    marginBottom: 10,
  },

  languageContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 20,
  },

  languageButton: {
    backgroundColor: "#161B22",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#30363D",
  },

  selectedLanguage: {
    backgroundColor: "#1F6FEB",
    borderColor: "#1F6FEB",
  },

  languageText: {
    color: "#FFFFFF",
    fontSize: 14,
  },

});