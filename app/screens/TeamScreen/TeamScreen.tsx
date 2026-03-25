import React, { useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  FlatList,
} from "react-native";
import RBSheet from "react-native-raw-bottom-sheet";
import navigationOptions from "./TeamScreen.navigationOptions";

const StudyTeamScreen = () => {
  const contactSheetRef = useRef();
  const supportSheetRef = useRef();

  const studyCoordinators = [
    {
      id: "1",
      name: "Sarah Johnson",
      role: "Study Coordinator",
      availability: "Mon – Fri · 9:00 AM – 5:00 PM",
      phone: "+1 (555) 123-4567",
      email: "sarah.johnson@clinicaltrial.com",
      specialization: "Patient Coordination",
    },
    {
      id: "2",
      name: "Dr. Michael Chen",
      role: "Principal Investigator",
      availability: "Mon – Thu · 10:00 AM – 4:00 PM",
      phone: "+1 (555) 234-5678",
      email: "michael.chen@clinicaltrial.com",
      specialization: "Medical Oversight",
    },
    {
      id: "3",
      name: "Emily Rodriguez",
      role: "Research Nurse",
      availability: "Mon – Fri · 8:00 AM – 6:00 PM",
      phone: "+1 (555) 345-6789",
      email: "emily.rodriguez@clinicaltrial.com",
      specialization: "Clinical Care",
    },
  ];

  const supportResources = [
    {
      id: "1",
      title: "Trial Help Desk",
      description: "24/7 support for trial-related questions",
      icon: "💬",
      contact: "+1 (800) 555-HELP",
    },
    {
      id: "2",
      title: "Medical Questions",
      description: "Connect with medical staff",
      icon: "🏥",
      contact: "+1 (800) 555-MEDI",
    },
    {
      id: "3",
      title: "Scheduling Support",
      description: "Appointment and visit scheduling",
      icon: "📅",
      contact: "+1 (800) 555-SCHED",
    },
    {
      id: "4",
      title: "Technical Support",
      description: "App and device assistance",
      icon: "⚙️",
      contact: "+1 (800) 555-TECH",
    },
  ];

  const [selectedContact, setSelectedContact] = React.useState(null);

  const openContactSheet = (contact) => {
    setSelectedContact(contact);
    contactSheetRef.current.open();
  };

  const renderCoordinatorCard = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={() => openContactSheet(item)}
    >
      <View style={styles.cardHeader}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>
            {item.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </Text>
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.role}>{item.role}</Text>
          <Text style={styles.specialization}>{item.specialization}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.availabilityContainer}>
        <Text style={styles.availabilityLabel}>Available:</Text>
        <Text style={styles.time}>{item.availability}</Text>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryText}>📞 Call</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton}>
          <Text style={styles.secondaryText}>✉️ Message</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderSupportCard = ({ item }) => (
    <TouchableOpacity
      style={styles.supportCard}
      activeOpacity={0.7}
      onPress={() => {
        setSelectedContact(item);
        supportSheetRef.current.open();
      }}
    >
      <View style={styles.supportIconContainer}>
        <Text style={styles.supportIcon}>{item.icon}</Text>
      </View>
      <View style={styles.supportInfo}>
        <Text style={styles.supportTitle}>{item.title}</Text>
        <Text style={styles.supportDescription}>{item.description}</Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          {/* <Text style={styles.title}>Study Team</Text> */}
          <Text style={styles.subtitle}>
            Contact your clinical trial support team
          </Text>
        </View>

        {/* Study Coordinators Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Study Team</Text>
          <FlatList
            data={studyCoordinators}
            renderItem={renderCoordinatorCard}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        </View>

        {/* Research Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Research Support</Text>
          <FlatList
            data={supportResources}
            renderItem={renderSupportCard}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        </View>

        {/* Emergency Note */}
        <View style={styles.emergencyContainer}>
          <Text style={styles.emergencyIcon}>⚠️</Text>
          <Text style={styles.warning}>
            This screen is not for emergencies. If this is an emergency, please
            call local emergency services (911).
          </Text>
        </View>
      </ScrollView>

      {/* Contact Details Bottom Sheet */}
      <RBSheet
        ref={contactSheetRef}
        height={400}
        openDuration={250}
        customStyles={{
          container: styles.bottomSheet,
          draggableIcon: styles.draggableIcon,
        }}
      >
        {selectedContact && (
          <View style={styles.sheetContent}>
            <View style={styles.sheetAvatarContainer}>
              <Text style={styles.sheetAvatarText}>
                {selectedContact.name
                  ?.split(" ")
                  .map((n) => n[0])
                  .join("") || ""}
              </Text>
            </View>
            <Text style={styles.sheetName}>{selectedContact.name}</Text>
            <Text style={styles.sheetRole}>{selectedContact.role}</Text>

            <View style={styles.contactDetailsList}>
              <View style={styles.contactDetailItem}>
                <Text style={styles.contactDetailLabel}>Phone:</Text>
                <Text style={styles.contactDetailValue}>
                  {selectedContact.phone}
                </Text>
              </View>
              <View style={styles.contactDetailItem}>
                <Text style={styles.contactDetailLabel}>Email:</Text>
                <Text style={styles.contactDetailValue}>
                  {selectedContact.email}
                </Text>
              </View>
              <View style={styles.contactDetailItem}>
                <Text style={styles.contactDetailLabel}>Available:</Text>
                <Text style={styles.contactDetailValue}>
                  {selectedContact.availability}
                </Text>
              </View>
            </View>

            <TouchableOpacity style={styles.sheetCallButton}>
              <Text style={styles.primaryText}>📞 Call Now</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.sheetMessageButton}>
              <Text style={styles.secondaryText}>✉️ Send Message</Text>
            </TouchableOpacity>
          </View>
        )}
      </RBSheet>

      {/* Support Details Bottom Sheet */}
      <RBSheet
        ref={supportSheetRef}
        height={350}
        openDuration={250}
        customStyles={{
          container: styles.bottomSheet,
          draggableIcon: styles.draggableIcon,
        }}
      >
        {selectedContact && (
          <View style={styles.sheetContent}>
            <Text style={styles.supportSheetIcon}>{selectedContact.icon}</Text>
            <Text style={styles.sheetName}>{selectedContact.title}</Text>
            <Text style={styles.sheetDescription}>
              {selectedContact.description}
            </Text>

            <View style={styles.contactDetailsList}>
              <View style={styles.contactDetailItem}>
                <Text style={styles.contactDetailLabel}>Contact:</Text>
                <Text style={styles.contactDetailValue}>
                  {selectedContact.contact}
                </Text>
              </View>
              <View style={styles.contactDetailItem}>
                <Text style={styles.contactDetailLabel}>Availability:</Text>
                <Text style={styles.contactDetailValue}>24/7 Support</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.sheetCallButton}>
              <Text style={styles.primaryText}>Contact Support</Text>
            </TouchableOpacity>
          </View>
        )}
      </RBSheet>
    </SafeAreaView>
  );
};

StudyTeamScreen.navigationOptions = navigationOptions();


export default StudyTeamScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F9FC",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1E88E5",
    marginBottom: 8,
  },
  subtitle: {
    fontSize:22 ,
    color: "#607D8B",
    // lineHeight: 22,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#263238",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  avatarText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1E88E5",
  },
  cardInfo: {
    flex: 1,
  },
  name: {
    fontSize: 20,
    fontWeight: "600",
    color: "#263238",
    marginBottom: 4,
  },
  role: {
    fontSize: 15,
    color: "#455A64",
    marginBottom: 2,
  },
  specialization: {
    fontSize: 13,
    color: "#78909C",
  },
  divider: {
    height: 1,
    backgroundColor: "#ECEFF1",
    marginVertical: 16,
  },
  availabilityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  availabilityLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#455A64",
    marginRight: 8,
  },
  time: {
    fontSize: 14,
    color: "#78909C",
  },
  actionRow: {
    flexDirection: "row",
    gap: 12,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: "#1E88E5",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: "#E3F2FD",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryText: {
    color: "#1E88E5",
    fontSize: 16,
    fontWeight: "600",
  },
  supportCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  supportIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#F5F9FC",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  supportIcon: {
    fontSize: 24,
  },
  supportInfo: {
    flex: 1,
  },
  supportTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#263238",
    marginBottom: 4,
  },
  supportDescription: {
    fontSize: 14,
    color: "#78909C",
  },
  chevron: {
    fontSize: 28,
    color: "#CFD8DC",
    fontWeight: "300",
  },
  emergencyContainer: {
    flexDirection: "row",
    backgroundColor: "#FFEBEE",
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 24,
    alignItems: "flex-start",
  },
  emergencyIcon: {
    fontSize: 20,
    marginRight: 12,
    marginTop: 2,
  },
  warning: {
    flex: 1,
    fontSize: 14,
    color: "#C62828",
    lineHeight: 20,
  },
  bottomSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
  },
  draggableIcon: {
    backgroundColor: "#CFD8DC",
    width: 40,
    height: 5,
  },
  sheetContent: {
    paddingTop: 10,
    alignItems: "center",
  },
  sheetAvatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  sheetAvatarText: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1E88E5",
  },
  supportSheetIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  sheetName: {
    fontSize: 24,
    fontWeight: "700",
    color: "#263238",
    marginBottom: 8,
  },
  sheetRole: {
    fontSize: 16,
    color: "#607D8B",
    marginBottom: 24,
  },
  sheetDescription: {
    fontSize: 16,
    color: "#607D8B",
    marginBottom: 24,
    textAlign: "center",
  },
  contactDetailsList: {
    width: "100%",
    marginBottom: 24,
  },
  contactDetailItem: {
    flexDirection: "row",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ECEFF1",
  },
  contactDetailLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#455A64",
    width: 100,
  },
  contactDetailValue: {
    flex: 1,
    fontSize: 15,
    color: "#607D8B",
  },
  sheetCallButton: {
    width: "100%",
    backgroundColor: "#1E88E5",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 30,
  },
  sheetMessageButton: {
    width: "100%",
    backgroundColor: "#E3F2FD",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
});