import { useEffect, useState } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  ActivityIndicator,
} from "react-native";

import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  ClipboardList,
  MapPin,
  ListChecks,
  CheckCircle2,
  Circle,
} from "lucide-react-native";

import { getPlans } from "../services/planService";
import { getTrips } from "../services/tripService";
import { getTasks } from "../services/taskService";

import { styles } from "../styles/styles";

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const formatMonth = (date) => {
  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
};

const formatDisplayDate = (dateString) => {
  const [year, month, day] = dateString.split("-").map(Number);

  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

export default function Calendar() {
  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const [selectedDate, setSelectedDate] = useState(formatDate(today));

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load plans, trips, and tasks
  const loadEvents = async () => {
    try {
      setLoading(true);
      setError("");

      const [plans, trips, tasks] = await Promise.all([
        getPlans(),
        getTrips(),
        getTasks(),
      ]);

      const calendarEvents = [];

      // Plans
      plans.forEach((plan) => {
        if (plan.start_date) {
          calendarEvents.push({
            id: `plan-start-${plan.id}`,
            title: plan.title,
            date: plan.start_date,
            type: "Plan",
            detail: "Start date",
          });
        }

        if (plan.end_date && plan.end_date !== plan.start_date) {
          calendarEvents.push({
            id: `plan-end-${plan.id}`,
            title: plan.title,
            date: plan.end_date,
            type: "Plan",
            detail: "End date",
          });
        }
      });

      // Trips
      trips.forEach((trip) => {
        if (trip.start_date) {
          calendarEvents.push({
            id: `trip-start-${trip.id}`,
            title: trip.title,
            destination: trip.destination,
            date: trip.start_date,
            type: "Trip",
            detail: "Departure",
          });
        }

        if (trip.end_date && trip.end_date !== trip.start_date) {
          calendarEvents.push({
            id: `trip-end-${trip.id}`,
            title: trip.title,
            destination: trip.destination,
            date: trip.end_date,
            type: "Trip",
            detail: "Return",
          });
        }
      });

      // Tasks
      tasks.forEach((task) => {
        if (task.due_date) {
          calendarEvents.push({
            id: `task-${task.id}`,
            title: task.title,
            date: task.due_date,
            type: "Task",
            completed: Boolean(task.is_completed),
          });
        }
      });

      setEvents(calendarEvents);
    } catch (err) {
      console.error("Error loading calendar events:", err);
      setError("Could not load calendar events.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  // Month navigation
  const changeMonth = (amount) => {
    setCurrentMonth((previous) => {
      return new Date(previous.getFullYear(), previous.getMonth() + amount, 1);
    });
  };

  // Build calendar days
  const getCalendarDays = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  };

  const calendarDays = getCalendarDays();

  // Events for selected date
  const selectedEvents = events.filter((event) => event.date === selectedDate);

  // Event indicator colors
  const getEventColor = (type) => {
    if (type === "Plan") return "#A78BFA";
    if (type === "Trip") return "#38BDF8";
    return "#FBBF24";
  };

  const getEventIcon = (type) => {
    if (type === "Plan") return ClipboardList;
    if (type === "Trip") return MapPin;
    return ListChecks;
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.calendar_page}
      >
        <Text style={styles.heading}>Calendar</Text>
        <Text style={styles.subtitle}>
          Keep track of your plans, trips and tasks.
        </Text>

        {loading ? (
          <ActivityIndicator
            size="large"
            color="#38BDF8"
            style={{ marginTop: 50 }}
          />
        ) : error ? (
          <View style={styles.calendar_empty}>
            <Text style={styles.calendar_emptyText}>{error}</Text>
            <Pressable style={styles.calendar_todayButton} onPress={loadEvents}>
              <Text style={styles.calendar_todayText}>Try Again</Text>
            </Pressable>
          </View>
        ) : (
          <>
            {/* CALENDAR */}
            <View style={styles.calendar_container}>
              <View style={styles.calendar_header}>
                <Text style={styles.calendar_month}>
                  {formatMonth(currentMonth)}
                </Text>

                <View style={styles.calendar_navigation}>
                  <Pressable
                    style={styles.calendar_navButton}
                    onPress={() => changeMonth(-1)}
                  >
                    <ChevronLeft size={21} color="#FFFFFF" />
                  </Pressable>

                  <Pressable
                    style={styles.calendar_navButton}
                    onPress={() => changeMonth(1)}
                  >
                    <ChevronRight size={21} color="#FFFFFF" />
                  </Pressable>
                </View>
              </View>

              {/* TODAY BUTTON */}
              <Pressable
                style={styles.calendar_todayButton}
                onPress={() => {
                  setCurrentMonth(
                    new Date(today.getFullYear(), today.getMonth(), 1),
                  );
                  setSelectedDate(formatDate(today));
                }}
              >
                <CalendarDays size={15} color="#38BDF8" />
                <Text style={styles.calendar_todayText}>Today</Text>
              </Pressable>

              {/* WEEK DAYS */}
              <View style={styles.calendar_weekRow}>
                {WEEK_DAYS.map((day) => (
                  <Text key={day} style={styles.calendar_weekDay}>
                    {day}
                  </Text>
                ))}
              </View>

              {/* DATE GRID */}
              <View style={styles.calendar_grid}>
                {calendarDays.map((date, index) => {
                  if (!date) {
                    return (
                      <View
                        key={`empty-${index}`}
                        style={styles.calendar_dayCell}
                      />
                    );
                  }

                  const dateString = formatDate(date);

                  const isToday = dateString === formatDate(today);
                  const isSelected = dateString === selectedDate;

                  const dayEvents = events.filter(
                    (event) => event.date === dateString,
                  );

                  const hasPlan = dayEvents.some(
                    (event) => event.type === "Plan",
                  );

                  const hasTrip = dayEvents.some(
                    (event) => event.type === "Trip",
                  );

                  const hasTask = dayEvents.some(
                    (event) => event.type === "Task",
                  );

                  return (
                    <Pressable
                      key={dateString}
                      style={[
                        styles.calendar_dayCell,
                        isSelected && styles.calendar_selectedDay,
                        isToday && !isSelected && styles.calendar_todayCell,
                      ]}
                      onPress={() => setSelectedDate(dateString)}
                    >
                      <Text
                        style={[
                          styles.calendar_dayText,
                          isSelected && styles.calendar_selectedDayText,
                          isToday &&
                            !isSelected &&
                            styles.calendar_todayDayText,
                        ]}
                      >
                        {date.getDate()}
                      </Text>

                      <View style={styles.calendar_dots}>
                        {hasPlan && (
                          <View
                            style={[
                              styles.calendar_dot,
                              { backgroundColor: "#A78BFA" },
                            ]}
                          />
                        )}

                        {hasTrip && (
                          <View
                            style={[
                              styles.calendar_dot,
                              { backgroundColor: "#38BDF8" },
                            ]}
                          />
                        )}

                        {hasTask && (
                          <View
                            style={[
                              styles.calendar_dot,
                              { backgroundColor: "#FBBF24" },
                            ]}
                          />
                        )}
                      </View>
                    </Pressable>
                  );
                })}
              </View>

              {/* LEGEND */}
              <View style={styles.calendar_legend}>
                <View style={styles.calendar_legendItem}>
                  <View
                    style={[
                      styles.calendar_dot,
                      { backgroundColor: "#A78BFA" },
                    ]}
                  />
                  <Text style={styles.calendar_legendText}>Plans</Text>
                </View>

                <View style={styles.calendar_legendItem}>
                  <View
                    style={[
                      styles.calendar_dot,
                      { backgroundColor: "#38BDF8" },
                    ]}
                  />
                  <Text style={styles.calendar_legendText}>Trips</Text>
                </View>

                <View style={styles.calendar_legendItem}>
                  <View
                    style={[
                      styles.calendar_dot,
                      { backgroundColor: "#FBBF24" },
                    ]}
                  />
                  <Text style={styles.calendar_legendText}>Tasks</Text>
                </View>
              </View>
            </View>

            {/* SELECTED DATE EVENTS */}
            <View style={styles.calendar_eventsSection}>
              <View style={styles.calendar_eventsHeader}>
                <View>
                  <Text style={styles.sectionTitle}>Scheduled Activities</Text>
                  <Text style={styles.calendar_selectedDate}>
                    {formatDisplayDate(selectedDate)}
                  </Text>
                </View>

                <Text style={styles.plans_count}>
                  {selectedEvents.length} Events
                </Text>
              </View>

              {selectedEvents.length === 0 ? (
                <View style={styles.calendar_empty}>
                  <CalendarDays size={35} color="#667085" />
                  <Text style={styles.calendar_emptyTitle}>
                    Nothing scheduled
                  </Text>
                  <Text style={styles.calendar_emptyText}>
                    No activities for this date.
                  </Text>
                </View>
              ) : (
                selectedEvents.map((event) => {
                  const Icon = getEventIcon(event.type);

                  return (
                    <View key={event.id} style={styles.calendar_eventCard}>
                      <View
                        style={[
                          styles.calendar_eventIcon,
                          { backgroundColor: `${getEventColor(event.type)}20` },
                        ]}
                      >
                        <Icon size={21} color={getEventColor(event.type)} />
                      </View>

                      <View style={styles.calendar_eventInfo}>
                        <Text style={styles.calendar_eventType}>
                          {event.type} · {event.detail || "Due date"}
                        </Text>

                        <Text style={styles.calendar_eventTitle}>
                          {event.title}
                        </Text>

                        {event.destination && (
                          <Text style={styles.calendar_eventDetail}>
                            {event.destination}
                          </Text>
                        )}

                        {event.type === "Task" && (
                          <View style={styles.calendar_taskStatus}>
                            {event.completed ? (
                              <CheckCircle2 size={14} color="#34D399" />
                            ) : (
                              <Circle size={14} color="#FBBF24" />
                            )}

                            <Text style={styles.calendar_eventDetail}>
                              {event.completed ? "Completed" : "Pending"}
                            </Text>
                          </View>
                        )}
                      </View>
                    </View>
                  );
                })
              )}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}
