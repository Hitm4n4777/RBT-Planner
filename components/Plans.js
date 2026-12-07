import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
} from "react-native";

import DateTimePicker from "@react-native-community/datetimepicker";
import {
  Plus,
  ArrowLeft,
  CalendarDays,
  Trash2,
  ClipboardList,
} from "lucide-react-native";

import { getPlans, createPlan, deletePlan } from "../services/planService";

import { styles } from "../styles/styles";

export default function Plans() {
  const [plans, setPlans] = useState([]);

  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  // Format date for SQLite
  const formatDate = (date) => {
    if (!date) return "";

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  // Load saved plans
  const loadPlans = async () => {
    try {
      const data = await getPlans();
      setPlans(data);
    } catch (error) {
      console.error("Error loading plans:", error);
    }
  };

  useEffect(() => {
    loadPlans();
  }, []);

  // Reset form
  const resetForm = () => {
    setTitle("");
    setDescription("");
    setStartDate(null);
    setEndDate(null);
    setShowStartPicker(false);
    setShowEndPicker(false);
  };

  // Create plan
  const handleCreatePlan = async () => {
    if (!title.trim()) {
      Alert.alert("Missing title", "Enter a plan title.");
      return;
    }

    if (startDate && endDate && endDate < startDate) {
      Alert.alert(
        "Invalid dates",
        "The end date cannot be earlier than the start date.",
      );
      return;
    }

    try {
      await createPlan(
        title.trim(),
        description.trim(),
        formatDate(startDate) || null,
        formatDate(endDate) || null,
      );

      resetForm();
      await loadPlans();
      setShowForm(false);
    } catch (error) {
      console.error("Error creating plan:", error);
      Alert.alert("Error", "Could not save your plan.");
    }
  };

  // Delete plan
  const handleDeletePlan = (id) => {
    Alert.alert("Delete Plan", "Are you sure you want to delete this plan?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deletePlan(id);
            await loadPlans();
          } catch (error) {
            console.error("Error deleting plan:", error);
            Alert.alert("Error", "Could not delete this plan.");
          }
        },
      },
    ]);
  };

  // ==========================
  // CREATE PLAN FORM
  // ==========================

  if (showForm) {
    return (
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.plans_page}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable
          style={styles.plans_backButton}
          onPress={() => {
            resetForm();
            setShowForm(false);
          }}
        >
          <ArrowLeft size={20} color="#FFFFFF" />
          <Text style={styles.plans_backText}>Back to Plans</Text>
        </Pressable>

        <Text style={styles.heading}>Create a Plan</Text>
        <Text style={styles.subtitle}>Add the details of your new plan.</Text>

        <View style={styles.plans_section}>
          <View style={styles.plans_formHeader}>
            <ClipboardList size={25} color="#38BDF8" />
            <View>
              <Text style={styles.sectionTitle}>Plan Details</Text>
              <Text style={styles.plans_formSubtitle}>
                Give your plan a name and description.
              </Text>
            </View>
          </View>

          <Text style={styles.plans_label}>Plan Title</Text>

          <TextInput
            style={styles.plans_input}
            placeholder="Enter plan title"
            placeholderTextColor="#777"
            value={title}
            onChangeText={setTitle}
          />

          <Text style={styles.plans_label}>Description</Text>

          <TextInput
            style={[styles.plans_input, styles.multilineInput]}
            placeholder="Describe your plan..."
            placeholderTextColor="#777"
            value={description}
            onChangeText={setDescription}
            multiline
            textAlignVertical="top"
          />

          <Text style={styles.plans_label}>Start Date</Text>

          <Pressable
            style={styles.plans_dateInput}
            onPress={() => setShowStartPicker(true)}
          >
            <CalendarDays size={18} color="#38BDF8" />
            <Text style={styles.plans_dateText}>
              {startDate ? formatDate(startDate) : "Select start date"}
            </Text>
          </Pressable>

          {showStartPicker && (
            <DateTimePicker
              value={startDate || new Date()}
              mode="date"
              display="default"
              maximumDate={endDate || undefined}
              onChange={(event, selectedDate) => {
                setShowStartPicker(false);

                if (event.type === "set" && selectedDate) {
                  setStartDate(selectedDate);
                }
              }}
            />
          )}

          <Text style={styles.plans_label}>End Date</Text>

          <Pressable
            style={styles.plans_dateInput}
            onPress={() => setShowEndPicker(true)}
          >
            <CalendarDays size={18} color="#38BDF8" />
            <Text style={styles.plans_dateText}>
              {endDate ? formatDate(endDate) : "Select end date"}
            </Text>
          </Pressable>

          {showEndPicker && (
            <DateTimePicker
              value={endDate || startDate || new Date()}
              mode="date"
              display="default"
              minimumDate={startDate || undefined}
              onChange={(event, selectedDate) => {
                setShowEndPicker(false);

                if (event.type === "set" && selectedDate) {
                  setEndDate(selectedDate);
                }
              }}
            />
          )}

          <Pressable style={styles.plans_button} onPress={handleCreatePlan}>
            <Plus size={19} color="#FFFFFF" />
            <Text style={styles.plans_buttonText}>Create Plan</Text>
          </Pressable>
        </View>
      </ScrollView>
    );
  }

  // ==========================
  // PLANS DASHBOARD
  // ==========================

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.plans_page}
      >
        <Text style={styles.heading}>My Plans</Text>
        <Text style={styles.subtitle}>Create and manage your plans.</Text>

        <View style={styles.plans_savedHeader}>
          <Text style={styles.sectionTitle}>Saved Plans</Text>
          <Text style={styles.plans_count}>
            {plans.length} {plans.length === 1 ? "Plan" : "Plans"}
          </Text>
        </View>

        {plans.length === 0 ? (
          <View style={styles.plans_empty}>
            <ClipboardList size={42} color="#667085" />
            <Text style={styles.plans_emptyTitle}>No plans yet</Text>
            <Text style={styles.plans_emptyText}>
              Your saved plans will appear here.
            </Text>
          </View>
        ) : (
          plans.map((plan) => (
            <View key={plan.id} style={styles.plans_card}>
              <View style={styles.plans_cardTop}>
                <View style={styles.plans_cardIcon}>
                  <ClipboardList size={22} color="#38BDF8" />
                </View>

                <View style={styles.plans_cardInfo}>
                  <Text style={styles.cardTitle}>{plan.title}</Text>

                  {!!plan.description && (
                    <Text style={styles.description}>{plan.description}</Text>
                  )}
                </View>

                <Pressable
                  style={styles.plans_deleteButton}
                  onPress={() => handleDeletePlan(plan.id)}
                >
                  <Trash2 size={19} color="#F87171" />
                </Pressable>
              </View>

              {(plan.start_date || plan.end_date) && (
                <View style={styles.plans_cardDate}>
                  <CalendarDays size={16} color="#38BDF8" />
                  <Text style={styles.cardDate}>
                    {plan.start_date || "No start date"}
                    {" — "}
                    {plan.end_date || "No end date"}
                  </Text>
                </View>
              )}
            </View>
          ))
        )}
      </ScrollView>

      <Pressable style={styles.plans_fab} onPress={() => setShowForm(true)}>
        <Plus size={30} color="#FFFFFF" strokeWidth={2.5} />
      </Pressable>
    </View>
  );
}
