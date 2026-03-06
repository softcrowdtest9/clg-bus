import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  StatusBar,
  RefreshControl,
  Dimensions,
} from "react-native";
import { Ionicons, MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import moment from "moment";

const { width } = Dimensions.get("window");

const Booking = ({ navigation }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [userData, setUserData] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState("all");

  useEffect(() => {
    fetchUserData();
    fetchBookings();
  }, []);

  const fetchUserData = async () => {
    try {
      const userDataString = await AsyncStorage.getItem("userData");
      if (userDataString) {
        const data = JSON.parse(userDataString);
        setUserData(data);
      }
    } catch (error) {
      console.log("Error fetching user data:", error);
    }
  };

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem("token");
      const userDataString = await AsyncStorage.getItem("userData");
      
      if (userDataString && token) {
        const user = JSON.parse(userDataString);
        const response = await axios.get(
          `http://192.168.1.10:5000/api/users/${user.id}/bookings`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (response.data.status === "success") {
          setBookings(response.data.data);
        }
      }
    } catch (error) {
      console.log("Error fetching bookings:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchBookings();
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "confirmed":
        return "#4CAF50";
      case "pending":
        return "#FF9800";
      case "cancelled":
        return "#F44336";
      case "completed":
        return "#2196F3";
      default:
        return "#757575";
    }
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case "confirmed":
        return "checkmark-circle";
      case "pending":
        return "time";
      case "cancelled":
        return "close-circle";
      case "completed":
        return "checkmark-done-circle";
      default:
        return "help-circle";
    }
  };

  const getBusImage = () => {
    const busImages = [
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://plus.unsplash.com/premium_photo-1661963542752-9a8a1d72fb28?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0",
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.0.3",
    ];
    return busImages[Math.floor(Math.random() * busImages.length)];
  };

  const formatDate = (dateString) => {
    return moment(dateString).format("MMM DD, YYYY");
  };

  const formatTime = (dateString) => {
    return moment(dateString).format("hh:mm A");
  };

  const filterBookings = () => {
    const now = new Date();
    switch (selectedFilter) {
      case "upcoming":
        return bookings.filter(booking => 
          new Date(booking.schedule.departure_time) > now && 
          booking.booking_status.toLowerCase() === "confirmed"
        );
      case "past":
        return bookings.filter(booking => 
          new Date(booking.schedule.departure_time) <= now
        );
      case "cancelled":
        return bookings.filter(booking => 
          booking.booking_status.toLowerCase() === "cancelled"
        );
      default:
        return bookings;
    }
  };

  const renderBookingCard = ({ item, index }) => (
    <View style={styles.bookingCard}>
      {/* Card Header */}
      <View style={styles.cardHeader}>
        <View style={styles.headerLeft}>
          <View style={styles.cardNumber}>
            <Text style={styles.cardNumberText}>{index + 1}</Text>
          </View>
          <View>
            <Text style={styles.pnrText}>PNR: {item.pnr_number}</Text>
            <Text style={styles.dateText}>
              Booked on {moment(item.created_at).format("MMM DD, YYYY")}
            </Text>
          </View>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(item.booking_status)}15` }]}>
          <Ionicons 
            name={getStatusIcon(item.booking_status)} 
            size={14} 
            color={getStatusColor(item.booking_status)} 
          />
          <Text style={[styles.statusText, { color: getStatusColor(item.booking_status) }]}>
            {item.booking_status}
          </Text>
        </View>
      </View>

      {/* Route Information */}
      <View style={styles.routeSection}>
        <View style={styles.routeInfo}>
          <View style={styles.locationRow}>
            <View style={styles.locationBox}>
              <Text style={styles.locationTime}>{formatTime(item.schedule.departure_time)}</Text>
              <Text style={styles.locationName}>{item.route.origin}</Text>
            </View>
            
            <View style={styles.durationContainer}>
              <View style={styles.durationLine}>
                <View style={styles.durationDot} />
                <View style={styles.durationLineMiddle} />
                <View style={styles.durationDot} />
              </View>
              <Text style={styles.durationText}>
                {moment(item.schedule.arrival_time).diff(moment(item.schedule.departure_time), 'hours')}h
              </Text>
            </View>
            
            <View style={[styles.locationBox, styles.locationBoxRight]}>
              <Text style={styles.locationTime}>{formatTime(item.schedule.arrival_time)}</Text>
              <Text style={styles.locationName}>{item.route.destination}</Text>
            </View>
          </View>
          
          <View style={styles.busInfoRow}>
            <View style={styles.busInfo}>
              <Ionicons name="bus-outline" size={16} color="#666" />
              <Text style={styles.busText}>{item.bus.bus_number}</Text>
            </View>
            <View style={styles.seatsInfo}>
              <Ionicons name="people-outline" size={16} color="#666" />
              <Text style={styles.seatsText}>
                {item.seats.length} seat{item.seats.length > 1 ? 's' : ''} • {item.seats.join(', ')}
              </Text>
            </View>
          </View>
        </View>
        
        <Image 
          source={{ uri: getBusImage() }}
          style={styles.routeImage}
        />
      </View>

      {/* Card Footer */}
      <View style={styles.cardFooter}>
        <View style={styles.footerLeft}>
          <Text style={styles.fareLabel}>Total Fare</Text>
          <Text style={styles.fareAmount}>₹{item.total_fare.toFixed(2)}</Text>
        </View>
        <View style={styles.footerRight}>
          <View style={styles.paymentStatus}>
            <Text style={[
              styles.paymentText,
              { color: item.payment_status === "paid" ? "#4CAF50" : "#FF9800" }
            ]}>
              {item.payment_status === "paid" ? "Paid" : "Payment Pending"}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Image 
        source={{ uri: "https://cdn-icons-png.flaticon.com/512/4076/4076478.png" }}
        style={styles.emptyIcon}
      />
      <Text style={styles.emptyTitle}>No Bookings Found</Text>
      <Text style={styles.emptyText}>
        {selectedFilter === "all" 
          ? "You haven't made any bookings yet."
          : `No ${selectedFilter} bookings found.`}
      </Text>
      <TouchableOpacity 
        style={styles.bookNowButton}
        onPress={() => navigation.navigate("Home")}
      >
        <Ionicons name="bus-outline" size={20} color="#FFFFFF" />
        <Text style={styles.bookNowText}>Book a Bus Now</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#F7E3B2" barStyle="dark-content" />
      
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#4F46E5"]}
            tintColor="#4F46E5"
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Bookings</Text>
          <View style={styles.headerRight} />
        </View>

        {/* Welcome Card */}
        <View style={styles.welcomeCard}>
          <View style={styles.welcomeTextContainer}>
            <Text style={styles.welcomeTitle}>Your Journeys</Text>
            <Text style={styles.welcomeSubtitle}>
              {bookings.length} total booking{bookings.length !== 1 ? 's' : ''} • {bookings.filter(b => b.booking_status === "confirmed").length} confirmed
            </Text>
          </View>
          <Image
            source={{ uri: "https://cdn-icons-png.flaticon.com/512/3097/3097140.png" }}
            style={styles.welcomeIcon}
          />
        </View>

        {/* Filter Tabs */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filterContainer}
        >
          {["all", "upcoming", "past", "cancelled"].map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterTab,
                selectedFilter === filter && styles.filterTabActive
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text style={[
                styles.filterTabText,
                selectedFilter === filter && styles.filterTabTextActive
              ]}>
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Bookings List */}
        {filterBookings().length > 0 ? (
          <View style={styles.bookingsContainer}>
            {filterBookings().map((item, index) => (
              <React.Fragment key={item.id}>
                {renderBookingCard({ item, index })}
              </React.Fragment>
            ))}
          </View>
        ) : (
          renderEmptyState()
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Booking;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F7E3B2",
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 30,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  headerRight: {
    width: 40,
  },
  welcomeCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#4F46E5",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  welcomeTextContainer: {
    flex: 1,
  },
  welcomeTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 6,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: "#E0E0E0",
  },
  welcomeIcon: {
    width: 60,
    height: 60,
    tintColor: "#FFFFFF",
    opacity: 0.8,
  },
  filterContainer: {
    marginBottom: 20,
  },
  filterTab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginRight: 12,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
  },
  filterTabActive: {
    backgroundColor: "#4F46E5",
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#666",
  },
  filterTabTextActive: {
    color: "#FFFFFF",
  },
  bookingsContainer: {
    marginBottom: 20,
  },
  bookingCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
    paddingBottom: 16,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#4F46E5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  cardNumberText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  pnrText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  dateText: {
    fontSize: 12,
    color: "#666",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
    marginLeft: 4,
  },
  routeSection: {
    flexDirection: "row",
    marginBottom: 16,
  },
  routeInfo: {
    flex: 1,
    marginRight: 12,
  },
  locationRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  locationBox: {
    flex: 1,
  },
  locationBoxRight: {
    alignItems: "flex-end",
  },
  locationTime: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  locationName: {
    fontSize: 14,
    color: "#666",
  },
  durationContainer: {
    alignItems: "center",
    paddingHorizontal: 12,
  },
  durationLine: {
    flexDirection: "row",
    alignItems: "center",
  },
  durationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#4F46E5",
  },
  durationLineMiddle: {
    width: 60,
    height: 1,
    backgroundColor: "#E0E0E0",
  },
  durationText: {
    fontSize: 12,
    color: "#FF9800",
    fontWeight: "600",
    marginTop: 4,
  },
  busInfoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F8F8F8",
    padding: 12,
    borderRadius: 8,
  },
  busInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  busText: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
    marginLeft: 6,
  },
  seatsInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  seatsText: {
    fontSize: 12,
    color: "#666",
    marginLeft: 4,
  },
  routeImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
  },
  footerLeft: {
    flex: 1,
  },
  fareLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 2,
  },
  fareAmount: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FF9800",
  },
  footerRight: {
    flex: 1,
    alignItems: "flex-end",
  },
  paymentStatus: {
    backgroundColor: "#F8F8F8",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  paymentText: {
    fontSize: 12,
    fontWeight: "600",
  },
  emptyContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
  },
  emptyIcon: {
    width: 80,
    height: 80,
    marginBottom: 15,
    tintColor: "#CCC",
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#666",
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
    marginBottom: 20,
  },
  bookNowButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4F46E5",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
  },
  bookNowText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
});