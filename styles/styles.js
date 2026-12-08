import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101114",
  },

  screen: {
    flex: 1,
    padding: 22,
    paddingTop: 35,
  },

  heading: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "700",
  },

  subtitle: {
    color: "#92949E",
    fontSize: 14,
    marginTop: 6,
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "600",
  },

  description: {
    color: "#E5E7EB",
    fontSize: 14,
    lineHeight: 22,
    marginTop: 10,
  },

  content: {
    flex: 1,
  },

  navigation: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 65,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "rgba(15, 16, 22, 0.69)",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.08)",
    overflow: "hidden",
    borderRadius: 20,
    zIndex: 50,
  },

  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },

  navText: {
    color: "#92949E",
    fontSize: 10,
  },

  activeNavText: {
    color: "#A78BFA",
  },

  Cat_heading: {
    color: "#ffffff",
    fontSize: 35,
    marginTop: 20,
    marginBottom: -20,
  },
  EMO_CAT_IMG: {
    marginTop: 20,
    width: "100%",
    height: "100%",
    aspectRatio: 4 / 5,

    borderRadius: 15,
  },

  // HOME

  home_section: {
    marginTop: 35,
    padding: 20,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(105, 210, 255, 0.55)",
    shadowColor: "#00d5fb",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 1,
    shadowRadius: 14,
    elevation: 12,
  },

  home_page: {
    flex: 1,
    marginTop: 24,
  },

  home_tiles: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 16,
    paddingBottom: 110,
  },

  tile: {
    width: "48%",
    minHeight: 150,
    backgroundColor: "#003459",
    borderRadius: 14,
    overflow: "hidden",
    padding: 16,
    justifyContent: "space-between",
    position: "relative",
  },

  tileGradient: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },

  tile_tasks: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
  },

  tileDescription: {
    color: "#D6F0ED",
    fontSize: 13,
    lineHeight: 18,
    marginTop: 12,
  },

  tileArrow: {
    position: "absolute",
    top: 14,
    right: 14,
  },

  tileWrapper: {
    padding: 0,
  },

  // PLANS

  plans_section: {
    marginTop: 35,
    padding: 20,
    backgroundColor: "#2217b4",
    borderRadius: 14,
  },

  plans_input: {
    backgroundColor: "#121614ea",
    color: "#FFFFFF",
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#3b4deb",
    marginTop: 12,
    fontSize: 14,
  },

  multilineInput: {
    minHeight: 90,
    textAlignVertical: "top",
  },

  plans_button: {
    backgroundColor: "#383b3b",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 16,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 15,
  },

  card: {
    backgroundColor: "#1C1D23",
    padding: 18,
    borderRadius: 12,
    marginTop: 12,
  },

  cardTitle: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },

  cardDate: {
    color: "#A78BFA",
    fontSize: 12,
    marginTop: 10,
  },

  deleteButton: {
    alignSelf: "flex-end",
    paddingTop: 12,
  },

  deleteText: {
    color: "#F87171",
    fontSize: 13,
  },

  emptyText: {
    color: "#92949E",
    textAlign: "center",
    marginTop: 25,
  },

  plans_page: {
    paddingBottom: 110,
  },

  plans_section: {
    backgroundColor: "#1C1D23",
    borderRadius: 16,
    padding: 18,
    marginTop: 25,
    borderWidth: 1,
    borderColor: "#30313A",
  },

  plans_backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginBottom: 25,
  },

  plans_backText: {
    color: "#FFFFFF",
    fontSize: 14,
  },

  plans_formHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 25,
  },

  plans_formSubtitle: {
    color: "#92949E",
    fontSize: 12,
    marginTop: 4,
  },

  plans_label: {
    color: "#D6D7DE",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 9,
  },

  plans_input: {
    backgroundColor: "#10141C",
    borderWidth: 1,
    borderColor: "#303B4A",
    borderRadius: 11,
    padding: 14,
    color: "#FFFFFF",
    fontSize: 14,
    marginBottom: 19,
  },

  multilineInput: {
    minHeight: 100,
  },

  plans_dateInput: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#10141C",
    borderWidth: 1,
    borderColor: "#303B4A",
    borderRadius: 11,
    paddingHorizontal: 13,
    paddingVertical: 15,
    marginBottom: 19,
  },

  plans_dateText: {
    color: "#FFFFFF",
    fontSize: 13,
  },

  plans_button: {
    backgroundColor: "#007EA7",
    borderRadius: 11,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginTop: 8,
  },

  plans_buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  plans_addButton: {
    backgroundColor: "#007EA7",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    padding: 15,
    borderRadius: 12,
    marginTop: 28,
    marginBottom: 30,
  },

  plans_addButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  plans_savedHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  plans_count: {
    color: "#92949E",
    fontSize: 12,
  },

  plans_empty: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 45,
    backgroundColor: "#1C1D23",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#30313A",
  },

  plans_emptyTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    marginTop: 14,
  },

  plans_emptyText: {
    color: "#92949E",
    fontSize: 13,
    marginTop: 7,
  },

  plans_card: {
    backgroundColor: "#1C1D23",
    borderRadius: 14,
    padding: 16,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: "#30313A",
  },

  plans_cardTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },

  plans_cardIcon: {
    width: 42,
    height: 42,
    borderRadius: 11,
    backgroundColor: "#102D3A",
    alignItems: "center",
    justifyContent: "center",
  },

  plans_cardInfo: {
    flex: 1,
  },

  plans_deleteButton: {
    padding: 7,
  },

  plans_cardDate: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#30313A",
  },

  plans_fab: {
    position: "absolute",
    bottom: 25,
    right: 22,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#007EA7",
    alignItems: "center",
    justifyContent: "center",
    elevation: 8,
    shadowColor: "#00D5FB",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    zIndex: 10,
  },

  // Trips

  trips_page: {
    paddingBottom: 110,
  },

  trips_section: {
    backgroundColor: "#1C1D23",
    borderRadius: 16,
    padding: 18,
    marginTop: 25,
    borderWidth: 1,
    borderColor: "#30313A",
  },

  trips_savedHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 30,
    marginBottom: 16,
  },

  trips_card: {
    backgroundColor: "#1C1D23",
    borderRadius: 14,
    padding: 16,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: "#30313A",
  },

  trips_destination: {
    color: "#38BDF8",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 5,
    marginBottom: 7,
  },

  // TASKS
  tasks_page: {
    paddingBottom: 110,
  },

  tasks_section: {
    backgroundColor: "#1C1D23",
    borderRadius: 16,
    padding: 18,
    marginTop: 25,
    borderWidth: 1,
    borderColor: "#30313A",
  },

  tasks_stats: {
    flexDirection: "row",
    gap: 10,
    marginTop: 28,
    marginBottom: 25,
  },

  tasks_statCard: {
    flex: 1,
    backgroundColor: "#1C1D23",
    borderRadius: 13,
    paddingVertical: 18,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#30313A",
  },

  tasks_statNumber: {
    color: "#38BDF8",
    fontSize: 23,
    fontWeight: "700",
  },

  tasks_statLabel: {
    color: "#92949E",
    fontSize: 11,
    marginTop: 6,
  },

  tasks_filterRow: {
    flexDirection: "row",
    gap: 9,
    marginBottom: 25,
  },

  tasks_filterButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 11,
    borderRadius: 10,
    backgroundColor: "#1C1D23",
    borderWidth: 1,
    borderColor: "#30313A",
  },

  tasks_activeFilter: {
    backgroundColor: "#007EA7",
    borderColor: "#007EA7",
  },

  tasks_filterText: {
    color: "#92949E",
    fontSize: 12,
    fontWeight: "600",
  },

  tasks_activeFilterText: {
    color: "#FFFFFF",
  },

  tasks_savedHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  tasks_card: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    backgroundColor: "#1C1D23",
    borderRadius: 14,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#30313A",
  },

  tasks_checkButton: {
    paddingTop: 2,
  },

  tasks_cardInfo: {
    flex: 1,
  },

  tasks_completedTitle: {
    color: "#92949E",
    textDecorationLine: "line-through",
  },

  tasks_dueDate: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 12,
  },

  // Calendar

  calendar_page: {
    paddingBottom: 110,
  },

  calendar_container: {
    backgroundColor: "#1C1D23",
    borderRadius: 16,
    padding: 16,
    marginTop: 28,
    borderWidth: 1,
    borderColor: "#30313A",
  },

  calendar_header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  calendar_month: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "700",
  },

  calendar_navigation: {
    flexDirection: "row",
    gap: 8,
  },

  calendar_navButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#30313A",
    alignItems: "center",
    justifyContent: "center",
  },

  calendar_todayButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 7,
    backgroundColor: "#102D3A",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 9,
    marginTop: 15,
  },

  calendar_todayText: {
    color: "#38BDF8",
    fontSize: 12,
    fontWeight: "600",
  },

  calendar_weekRow: {
    flexDirection: "row",
    marginTop: 24,
    marginBottom: 10,
  },

  calendar_weekDay: {
    width: "14.2857%",
    textAlign: "center",
    color: "#92949E",
    fontSize: 11,
    fontWeight: "600",
  },

  calendar_grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  calendar_dayCell: {
    width: "14.2857%",
    height: 53,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },

  calendar_dayText: {
    color: "#D6D7DE",
    fontSize: 13,
    fontWeight: "500",
  },

  calendar_selectedDay: {
    backgroundColor: "#007EA7",
  },

  calendar_selectedDayText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  calendar_todayCell: {
    borderWidth: 1,
    borderColor: "#38BDF8",
  },

  calendar_todayDayText: {
    color: "#38BDF8",
    fontWeight: "700",
  },

  calendar_dots: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    height: 7,
    marginTop: 3,
  },

  calendar_dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },

  calendar_legend: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    marginTop: 18,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#30313A",
  },

  calendar_legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  calendar_legendText: {
    color: "#92949E",
    fontSize: 11,
  },

  calendar_eventsSection: {
    marginTop: 28,
  },

  calendar_eventsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  calendar_selectedDate: {
    color: "#92949E",
    fontSize: 12,
    marginTop: 6,
  },

  calendar_eventCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    backgroundColor: "#1C1D23",
    borderRadius: 13,
    padding: 15,
    marginBottom: 11,
    borderWidth: 1,
    borderColor: "#30313A",
  },

  calendar_eventIcon: {
    width: 43,
    height: 43,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },

  calendar_eventInfo: {
    flex: 1,
  },

  calendar_eventType: {
    color: "#92949E",
    fontSize: 11,
    marginBottom: 5,
  },

  calendar_eventTitle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },

  calendar_eventDetail: {
    color: "#92949E",
    fontSize: 12,
    marginTop: 5,
  },

  calendar_taskStatus: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 5,
  },

  calendar_empty: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 35,
    paddingHorizontal: 15,
    backgroundColor: "#1C1D23",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#30313A",
  },

  calendar_emptyTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 12,
  },

  calendar_emptyText: {
    color: "#92949E",
    fontSize: 12,
    marginTop: 7,
    textAlign: "center",
  },
});
