import { View, Text, ScrollView, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import {
  ClipboardList,
  MapPin,
  ListChecks,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react-native";

import { styles } from "../styles/styles";

export default function Home({ onNavigate }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>Planner</Text>

      <Text style={styles.subtitle}>Your personal planning space.</Text>

      {/* Welcome Section */}
      <LinearGradient
        colors={["#00A8E8", "#007EA7", "#1C1D23"]}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: -1 }}
        style={styles.home_section}
      >
        <Text style={styles.sectionTitle}>Welcome back!</Text>

        <Text style={styles.description}>
          Organize your plans, trips and everyday tasks in one place.
        </Text>
      </LinearGradient>

      {/* Home Tiles */}
      <ScrollView
        style={styles.home_page}
        contentContainerStyle={styles.home_tiles}
        showsVerticalScrollIndicator={false}
      >
        {/* Plans */}
        <Pressable style={styles.tile} onPress={() => onNavigate("Plans")}>
          <LinearGradient
            colors={["#80D4F4", "#453d5234", "#c8cad4"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            pointerEvents="none"
            style={styles.tileGradient}
          />

          <ArrowUpRight size={20} color="#FFFFFF" style={styles.tileArrow} />

          <ClipboardList size={28} color="#FFFFFF" />

          <Text style={styles.tile_tasks}>My Plans</Text>

          <Text style={styles.tileDescription}>
            Create and manage your plans.
          </Text>
        </Pressable>

        {/* Trips */}
        <Pressable style={styles.tile} onPress={() => onNavigate("Trips")}>
          <LinearGradient
            colors={["#80D4F4", "#453d5234", "#c8cad4"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            pointerEvents="none"
            style={styles.tileGradient}
          />

          <ArrowUpRight size={20} color="#FFFFFF" style={styles.tileArrow} />

          <MapPin size={28} color="#FFFFFF" />

          <Text style={styles.tile_tasks}>My Trips</Text>

          <Text style={styles.tileDescription}>
            Plan and organize upcoming trips.
          </Text>
        </Pressable>

        {/* Tasks */}
        <Pressable style={styles.tile} onPress={() => onNavigate("Tasks")}>
          <LinearGradient
            colors={["#80D4F4", "#4b465263", "#ffffff"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            pointerEvents="none"
            style={styles.tileGradient}
          />

          <ArrowUpRight size={20} color="#FFFFFF" style={styles.tileArrow} />

          <ListChecks size={28} color="#FFFFFF" />

          <Text style={styles.tile_tasks}>My Tasks</Text>

          <Text style={styles.tileDescription}>
            Keep track of everyday tasks.
          </Text>
        </Pressable>

        {/* Calendar */}
        <Pressable style={styles.tile} onPress={() => onNavigate("Calendar")}>
          <LinearGradient
            colors={["#80D4F4", "#453d5234", "#c8cad4"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            pointerEvents="none"
            style={styles.tileGradient}
          />

          <ArrowUpRight size={20} color="#FFFFFF" style={styles.tileArrow} />

          <CalendarDays size={28} color="#FFFFFF" />

          <Text style={styles.tile_tasks}>Calendar</Text>

          <Text style={styles.tileDescription}>
            View your schedule at a glance.
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
