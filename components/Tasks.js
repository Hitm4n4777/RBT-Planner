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
  ListChecks,
  Circle,
  CircleCheck,
} from "lucide-react-native";

import {
  getTasks,
  createTask,
  deleteTask,
  updateTask,
} from "../services/taskService";

import { styles } from "../styles/styles";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [filter, setFilter] = useState("All");

  const formatDate = (date) => {
    if (!date) return "";

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const loadTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.error("Error loading tasks:", error);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDueDate(null);
    setShowDatePicker(false);
  };

  const handleCreateTask = async () => {
    if (!title.trim()) {
      Alert.alert("Missing title", "Enter a task title.");
      return;
    }

    try {
      await createTask(
        title.trim(),
        description.trim(),
        formatDate(dueDate) || null,
      );

      resetForm();
      await loadTasks();
      setShowForm(false);
    } catch (error) {
      console.error("Error creating task:", error);
      Alert.alert("Error", "Could not save your task.");
    }
  };

  const handleToggleTask = async (task) => {
    try {
      await updateTask(task.id, !task.is_completed);
      await loadTasks();
    } catch (error) {
      console.error("Error updating task:", error);
      Alert.alert("Error", "Could not update your task.");
    }
  };

  const handleDeleteTask = (id) => {
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteTask(id);
            await loadTasks();
          } catch (error) {
            console.error("Error deleting task:", error);
            Alert.alert("Error", "Could not delete your task.");
          }
        },
      },
    ]);
  };

  const completedCount = tasks.filter((task) =>
    Boolean(task.is_completed),
  ).length;

  const pendingCount = tasks.length - completedCount;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Completed") return Boolean(task.is_completed);
    if (filter === "Pending") return !task.is_completed;
    return true;
  });

  // ADD TASK FORM
  if (showForm) {
    return (
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.tasks_page}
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
          <Text style={styles.plans_backText}>Back to Tasks</Text>
        </Pressable>

        <Text style={styles.heading}>Add a Task</Text>
        <Text style={styles.subtitle}>Add something you need to get done.</Text>

        <View style={styles.tasks_section}>
          <View style={styles.plans_formHeader}>
            <ListChecks size={25} color="#38BDF8" />
            <View>
              <Text style={styles.sectionTitle}>Task Details</Text>
              <Text style={styles.plans_formSubtitle}>
                Enter your task information.
              </Text>
            </View>
          </View>

          <Text style={styles.plans_label}>Task Title</Text>

          <TextInput
            style={styles.plans_input}
            placeholder="What needs to be done?"
            placeholderTextColor="#777"
            value={title}
            onChangeText={setTitle}
          />

          <Text style={styles.plans_label}>Description</Text>

          <TextInput
            style={[styles.plans_input, styles.multilineInput]}
            placeholder="Add some details..."
            placeholderTextColor="#777"
            value={description}
            onChangeText={setDescription}
            multiline
            textAlignVertical="top"
          />

          <Text style={styles.plans_label}>Due Date</Text>

          <Pressable
            style={styles.plans_dateInput}
            onPress={() => setShowDatePicker(true)}
          >
            <CalendarDays size={18} color="#38BDF8" />
            <Text style={styles.plans_dateText}>
              {dueDate ? formatDate(dueDate) : "Select due date"}
            </Text>
          </Pressable>

          {showDatePicker && (
            <DateTimePicker
              value={dueDate || new Date()}
              mode="date"
              display="default"
              onChange={(event, selectedDate) => {
                setShowDatePicker(false);

                if (event.type === "set" && selectedDate) {
                  setDueDate(selectedDate);
                }
              }}
            />
          )}

          <Pressable style={styles.plans_button} onPress={handleCreateTask}>
            <Plus size={19} color="#FFFFFF" />
            <Text style={styles.plans_buttonText}>Save Task</Text>
          </Pressable>
        </View>
      </ScrollView>
    );
  }

  // TASKS DASHBOARD
  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.tasks_page}
      >
        <Text style={styles.heading}>My Tasks</Text>
        <Text style={styles.subtitle}>
          Keep track of everything you need to do.
        </Text>

        {/* TASK COUNTS */}
        <View style={styles.tasks_stats}>
          <View style={styles.tasks_statCard}>
            <Text style={styles.tasks_statNumber}>{tasks.length}</Text>
            <Text style={styles.tasks_statLabel}>Total Tasks</Text>
          </View>

          <View style={styles.tasks_statCard}>
            <Text style={styles.tasks_statNumber}>{pendingCount}</Text>
            <Text style={styles.tasks_statLabel}>Pending</Text>
          </View>

          <View style={styles.tasks_statCard}>
            <Text style={styles.tasks_statNumber}>{completedCount}</Text>
            <Text style={styles.tasks_statLabel}>Completed</Text>
          </View>
        </View>

        {/* FILTERS */}
        <View style={styles.tasks_filterRow}>
          {["All", "Pending", "Completed"].map((item) => (
            <Pressable
              key={item}
              style={[
                styles.tasks_filterButton,
                filter === item && styles.tasks_activeFilter,
              ]}
              onPress={() => setFilter(item)}
            >
              <Text
                style={[
                  styles.tasks_filterText,
                  filter === item && styles.tasks_activeFilterText,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.tasks_savedHeader}>
          <Text style={styles.sectionTitle}>
            {filter === "All" ? "Your Tasks" : `${filter} Tasks`}
          </Text>

          <Text style={styles.plans_count}>{filteredTasks.length} Tasks</Text>
        </View>

        {filteredTasks.length === 0 ? (
          <View style={styles.plans_empty}>
            <ListChecks size={42} color="#667085" />
            <Text style={styles.plans_emptyTitle}>
              {filter === "All"
                ? "No tasks yet"
                : `No ${filter.toLowerCase()} tasks`}
            </Text>
            <Text style={styles.plans_emptyText}>
              Your tasks will appear here.
            </Text>
          </View>
        ) : (
          filteredTasks.map((task) => {
            const isCompleted = Boolean(task.is_completed);

            return (
              <View key={task.id} style={styles.tasks_card}>
                <Pressable
                  style={styles.tasks_checkButton}
                  onPress={() => handleToggleTask(task)}
                >
                  {isCompleted ? (
                    <CircleCheck size={24} color="#38BDF8" />
                  ) : (
                    <Circle size={24} color="#92949E" />
                  )}
                </Pressable>

                <View style={styles.tasks_cardInfo}>
                  <Text
                    style={[
                      styles.cardTitle,
                      isCompleted && styles.tasks_completedTitle,
                    ]}
                  >
                    {task.title}
                  </Text>

                  {!!task.description && (
                    <Text style={styles.description}>{task.description}</Text>
                  )}

                  {task.due_date && (
                    <View style={styles.tasks_dueDate}>
                      <CalendarDays size={15} color="#38BDF8" />
                      <Text style={styles.cardDate}>{task.due_date}</Text>
                    </View>
                  )}
                </View>

                <Pressable
                  style={styles.plans_deleteButton}
                  onPress={() => handleDeleteTask(task.id)}
                >
                  <Trash2 size={19} color="#F87171" />
                </Pressable>
              </View>
            );
          })
        )}
      </ScrollView>

      {/* FIXED ADD BUTTON */}
      <Pressable style={styles.plans_fab} onPress={() => setShowForm(true)}>
        <Plus size={30} color="#FFFFFF" strokeWidth={2.5} />
      </Pressable>
    </View>
  );
}
