import { useEffect, useState } from "react";
import {
  StatusBar,
  View,
  Text,
  Pressable,
  ActivityIndicator,
} from "react-native";

import {
  House,
  ClipboardList,
  Map,
  ListChecks,
  CalendarDays,
} from "lucide-react-native";

import Home from "./components/Home";
import Plans from "./components/Plans";
import Trips from "./components/Trips";
import Tasks from "./components/Tasks";
import Calendar from "./components/Calendar";

import { initializeDatabase } from "./database/db";
import { styles } from "./styles/styles";

const screens = {
  Home: { component: Home, icon: House },
  Plans: { component: Plans, icon: ClipboardList },
  Trips: { component: Trips, icon: Map },
  Tasks: { component: Tasks, icon: ListChecks },
  Calendar: { component: Calendar, icon: CalendarDays },
};

export default function App() {
  const [activeScreen, setActiveScreen] = useState("Home");
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function setup() {
      try {
        await initializeDatabase();
        setReady(true);
      } catch (err) {
        console.error("Database initialization failed:", err);
        setError("Could not initialize the database.");
      }
    }

    setup();
  }, []);

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>{error}</Text>
      </View>
    );
  }

  if (!ready) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#A78BFA" />
      </View>
    );
  }

  const ActiveScreen = screens[activeScreen].component;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.content}>
        <ActiveScreen onNavigate={setActiveScreen} />
      </View>

      <View style={styles.navigation}>
        {Object.entries(screens).map(([name, screen]) => {
          const Icon = screen.icon;
          const isActive = activeScreen === name;

          return (
            <Pressable
              key={name}
              style={styles.navItem}
              onPress={() => setActiveScreen(name)}
            >
              <Icon
                size={22}
                color={isActive ? "#00A8E8" : "#92949E"}
                strokeWidth={isActive ? 2.5 : 1.8}
              />

              <Text style={[styles.navText, isActive && styles.activeNavText]}>
                {name}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
