
import React, { useState } from "react";
import { ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import Calculator from "./Calculator";
import NewsAggregator from "./NewsAggregator";
import PersonalBudgetApp from "./PersonalBudgetApp";
import SimpleTextEditor from "./SimpleTextEditor";
import { ThemedView } from "../../components/themed-view";
import { ThemedText } from "../../components/themed-text";

type ProjectName = "home" | "calculator" | "news" | "budget" | "editor";

export default function App() {
  const [currentProject, setCurrentProject] = useState<ProjectName>("home");

  const projects = [
    { name: "calculator", label: "Calculator", component: Calculator },
    { name: "news", label: "News Aggregator", component: NewsAggregator },
    { name: "budget", label: "Personal Budget", component: PersonalBudgetApp },
    { name: "editor", label: "Text Editor", component: SimpleTextEditor },
  ];

  // Render the selected project or home screen
  const renderContent = () => {
    const project = projects.find((p) => p.name === currentProject);
    if (project) {
      const Component = project.component;
      return (
        <ThemedView style={styles.projectContainer}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setCurrentProject("home")}
          >
            <ThemedText type="defaultSemiBold" style={styles.backButtonText}>← Back to Home</ThemedText>
          </TouchableOpacity>
          <Component />
        </ThemedView>
      );
    }

    // Home screen
    return (
      <ScrollView style={styles.homeScreen}>
        <ThemedText type="title" style={styles.title}>Temi's Projects</ThemedText>
        <ThemedView style={styles.buttonGrid}>
          {projects.map((project) => (
            <TouchableOpacity
              key={project.name}
              style={styles.projectButton}
              onPress={() => setCurrentProject(project.name as ProjectName)}
            >
              <ThemedText type="defaultSemiBold" style={styles.projectButtonText}>{project.label}</ThemedText>
            </TouchableOpacity>
          ))}
        </ThemedView>
      </ScrollView>
    );
  };

  return <ThemedView style={styles.screen}>{renderContent()}</ThemedView>;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  homeScreen: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 30,
    marginTop: 20,
    textAlign: "center",
  },
  buttonGrid: {
    gap: 15,
  },
  projectButton: {
    backgroundColor: "#0a7ea4",
    padding: 20,
    borderRadius: 10,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    alignItems: "center",
  },
  projectButtonText: {
    fontSize: 18,
    fontWeight: "600",
  },
  projectContainer: {
    flex: 1,
  },
  backButton: {
    padding: 15,
    backgroundColor: "#0a7ea4",
    alignItems: "center",
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
