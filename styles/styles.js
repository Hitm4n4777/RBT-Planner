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
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#1C1D23",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#30313A",
  },

  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },

  navText: {
    color: "#92949E",
    fontSize: 11,
    fontWeight: "500",
  },

  activeNavText: {
    color: "#00A8E8",
    fontWeight: "700",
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
    paddingBottom: 24,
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
});

//
