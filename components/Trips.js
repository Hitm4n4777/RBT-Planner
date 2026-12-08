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
  MapPin,
  Plane,
} from "lucide-react-native";

import { getTrips, createTrip, deleteTrip } from "../services/tripService";

import { styles } from "../styles/styles";

export default function Trips() {
  const [trips, setTrips] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [destination, setDestination] = useState("");
  const [description, setDescription] = useState("");

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  const formatDate = (date) => {
    if (!date) return "";

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const loadTrips = async () => {
    try {
      const data = await getTrips();
      setTrips(data);
    } catch (error) {
      console.error("Error loading trips:", error);
    }
  };

  useEffect(() => {
    loadTrips();
  }, []);

  const resetForm = () => {
    setTitle("");
    setDestination("");
    setDescription("");
    setStartDate(null);
    setEndDate(null);
    setShowStartPicker(false);
    setShowEndPicker(false);
  };

  const handleCreateTrip = async () => {
    if (!title.trim() || !destination.trim()) {
      Alert.alert("Missing information", "Enter a trip title and destination.");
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
      await createTrip(
        title.trim(),
        destination.trim(),
        description.trim(),
        formatDate(startDate) || null,
        formatDate(endDate) || null,
      );

      resetForm();
      await loadTrips();
      setShowForm(false);
    } catch (error) {
      console.error("Error creating trip:", error);
      Alert.alert("Error", "Could not save your trip.");
    }
  };

  const handleDeleteTrip = (id) => {
    Alert.alert("Delete Trip", "Are you sure you want to delete this trip?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteTrip(id);
            await loadTrips();
          } catch (error) {
            console.error("Error deleting trip:", error);
            Alert.alert("Error", "Could not delete your trip.");
          }
        },
      },
    ]);
  };

  // ADD TRIP FORM
  if (showForm) {
    return (
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.trips_page}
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
          <Text style={styles.plans_backText}>Back to Trips</Text>
        </Pressable>

        <Text style={styles.heading}>Add a Trip</Text>
        <Text style={styles.subtitle}>Organize your next adventure.</Text>

        <View style={styles.trips_section}>
          <View style={styles.plans_formHeader}>
            <Plane size={25} color="#38BDF8" />
            <View>
              <Text style={styles.sectionTitle}>Trip Details</Text>
              <Text style={styles.plans_formSubtitle}>
                Enter your trip information.
              </Text>
            </View>
          </View>

          <Text style={styles.plans_label}>Trip Title</Text>

          <TextInput
            style={styles.plans_input}
            placeholder="e.g. Summer Vacation"
            placeholderTextColor="#777"
            value={title}
            onChangeText={setTitle}
          />

          <Text style={styles.plans_label}>Destination</Text>

          <TextInput
            style={styles.plans_input}
            placeholder="Where are you going?"
            placeholderTextColor="#777"
            value={destination}
            onChangeText={setDestination}
          />

          <Text style={styles.plans_label}>Description</Text>

          <TextInput
            style={[styles.plans_input, styles.multilineInput]}
            placeholder="Describe your trip..."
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

          <Pressable style={styles.plans_button} onPress={handleCreateTrip}>
            <Plus size={19} color="#FFFFFF" />
            <Text style={styles.plans_buttonText}>Save Trip</Text>
          </Pressable>
        </View>
      </ScrollView>
    );
  }

  // TRIPS DASHBOARD
  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.trips_page}
      >
        <Text style={styles.heading}>My Trips</Text>
        <Text style={styles.subtitle}>
          Organize your journeys and destinations.
        </Text>

        <View style={styles.trips_savedHeader}>
          <Text style={styles.sectionTitle}>Saved Trips</Text>
          <Text style={styles.plans_count}>
            {trips.length} {trips.length === 1 ? "Trip" : "Trips"}
          </Text>
        </View>

        {trips.length === 0 ? (
          <View style={styles.plans_empty}>
            <Plane size={42} color="#667085" />
            <Text style={styles.plans_emptyTitle}>No trips yet</Text>
            <Text style={styles.plans_emptyText}>
              Your upcoming trips will appear here.
            </Text>
          </View>
        ) : (
          trips.map((trip) => (
            <View key={trip.id} style={styles.trips_card}>
              <View style={styles.plans_cardTop}>
                <View style={styles.plans_cardIcon}>
                  <MapPin size={22} color="#38BDF8" />
                </View>

                <View style={styles.plans_cardInfo}>
                  <Text style={styles.cardTitle}>{trip.title}</Text>

                  <Text style={styles.trips_destination}>
                    {trip.destination}
                  </Text>

                  {!!trip.description && (
                    <Text style={styles.description}>{trip.description}</Text>
                  )}
                </View>

                <Pressable
                  style={styles.plans_deleteButton}
                  onPress={() => handleDeleteTrip(trip.id)}
                >
                  <Trash2 size={19} color="#F87171" />
                </Pressable>
              </View>

              {(trip.start_date || trip.end_date) && (
                <View style={styles.plans_cardDate}>
                  <CalendarDays size={16} color="#38BDF8" />
                  <Text style={styles.cardDate}>
                    {trip.start_date || "No start date"}
                    {" — "}
                    {trip.end_date || "No end date"}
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
