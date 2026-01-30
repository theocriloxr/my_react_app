import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Calculator from "./Calculator";
import NewsAggregator from "./NewsAggregator";
import PersonalBudgetApp from "./PersonalBudgetApp";
import SimpleTextEditor from "./SimpleTextEditor";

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
        <View style={styles.projectContainer}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setCurrentProject("home")}
          >
            <Text style={styles.backButtonText}>← Back to Home</Text>
          </TouchableOpacity>
          <Component />
        </View>
      );
    }

    // Home screen
    return (
      <ScrollView style={styles.homeScreen}>
        <Text style={styles.title}>Temi's Projects</Text>
        <View style={styles.buttonGrid}>
          {projects.map((project) => (
            <TouchableOpacity
              key={project.name}
              style={styles.projectButton}
              onPress={() => setCurrentProject(project.name as ProjectName)}
            >
              <Text style={styles.projectButtonText}>{project.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    );
  };

  return <View style={styles.screen}>{renderContent()}</View>;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f5f5f5",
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
    color: "#333",
  },
  buttonGrid: {
    gap: 15,
  },
  projectButton: {
    backgroundColor: "#007AFF",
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
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  projectContainer: {
    flex: 1,
  },
  backButton: {
    padding: 15,
    backgroundColor: "#007AFF",
    alignItems: "center",
  },
  backButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
