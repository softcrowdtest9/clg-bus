import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  FlatList,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  Dimensions,
  Modal,
  Animated,
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { Calendar } from "react-native-calendars";

const { width } = Dimensions.get("window");

const Home = ({ navigation }) => {
  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isLoading, setIsLoading] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [popularRoutes, setPopularRoutes] = useState([]);
  const [userData, setUserData] = useState(null);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  
  // Auto slider
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef(null);
  const scrollViewRef = useRef(null);

  // Auto slide images
  const sliderImages = [
    "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    "https://plus.unsplash.com/premium_photo-1661963542752-9a8a1d72fb28?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  ];

  // Format date to YYYY-MM-DD
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Format date for display
  const formatDisplayDate = (date) => {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  // Format date for calendar
  const getFormattedDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Auto slider effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => {
        const next = prev === sliderImages.length - 1 ? 0 : prev + 1;
        flatListRef.current?.scrollToIndex({
          index: next,
          animated: true
        });
        return next;
      });
    }, 4000);
    
    return () => clearInterval(timer);
  }, []);

  // Fetch user data and popular routes on mount
  useEffect(() => {
    fetchUserData();
    fetchPopularRoutes();
  }, []);

  const fetchUserData = async () => {
    try {
      const userDataString = await AsyncStorage.getItem("userData");
      if (userDataString) {
        const data = JSON.parse(userDataString);
        setUserData(data);
      } else {
        // If no user data in AsyncStorage, try to fetch from API
        await loadUserProfileFromAPI();
      }
    } catch (error) {
      console.log("Error fetching user data:", error);
    }
  };

  const loadUserProfileFromAPI = async () => {
    try {
      const token = await AsyncStorage.getItem("token");
      if (token) {
        const response = await axios.get("http://192.168.1.10:5000/api/users/profile", {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        if (response.data.status === "success") {
          const apiData = response.data.data;
          setUserData(apiData);
          // Store in AsyncStorage for future use
          await AsyncStorage.setItem("userData", JSON.stringify(apiData));
        }
      }
    } catch (error) {
      console.log("Error loading user profile from API:", error);
    }
  };

  const fetchPopularRoutes = async () => {
    try {
      const response = await axios.get("http://192.168.1.10:5000/api/routes");
      if (response.data.status === "success") {
        setPopularRoutes(response.data.data);
      }
    } catch (error) {
      console.log("Error fetching popular routes:", error);
    }
  };

  const handleProfilePress = () => {
    navigation.navigate("Profile");
  };

  const handleSearch = async () => {
    if (!fromLocation.trim() || !toLocation.trim()) {
      alert("Please enter both From and To locations");
      return;
    }

    setIsLoading(true);
    setHasSearched(true);
    try {
      const formattedDate = formatDate(selectedDate);
      const response = await axios.get("http://192.168.1.10:5000/api/routes/search", {
        params: {
          from: fromLocation.toLowerCase(),
          to: toLocation.toLowerCase(),
          date: formattedDate
        }
      });

      if (response.data.status === "success") {
        setSearchResults(response.data.data);
        setShowSearchModal(false);
        // Scroll to results after search
        setTimeout(() => {
          scrollViewRef.current?.scrollTo({ y: 220, animated: true });
        }, 300);
      } else {
        setSearchResults([]);
        alert("No buses found for this route");
      }
    } catch (error) {
      console.log("Search error:", error);
      alert("Error searching for buses. Please try again.");
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRouteSelect = (routeId) => {
    const formattedDate = formatDate(selectedDate);
    navigation.navigate("ScheduleSelection", {
      routeId,
      date: formattedDate,
      from: fromLocation,
      to: toLocation
    });
  };

  const handlePopularRouteSelect = (route) => {
    setFromLocation(route.origin);
    setToLocation(route.destination);
    setShowSearchModal(true);
  };

  const renderRouteCard = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => handleRouteSelect(item.id)}
      activeOpacity={0.9}
    >
      <View style={styles.cardImageContainer}>
        <Image 
          source={{ 
            uri: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
          }}
          style={styles.carImage}
        />
        <View style={styles.cardBadge}>
          <Ionicons name="bus-outline" size={16} color="#FFFFFF" />
          <Text style={styles.badgeText}>AC Sleeper</Text>
        </View>
      </View>
      
      <View style={styles.cardInfo}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardSubtitle}>
              {item.origin} → {item.destination}
            </Text>
          </View>
          <Text style={styles.cardPrice}>₹{item.min_fare}</Text>
        </View>
        
        <View style={styles.cardStats}>
          <View style={styles.statItem}>
            <Ionicons name="speedometer-outline" size={18} color="#FFA500" />
            <Text style={styles.statText}>{item.distance} km</Text>
          </View>
          
          <View style={styles.statItem}>
            <Ionicons name="time-outline" size={18} color="#4CAF50" />
            <Text style={styles.statText}>{item.duration} hrs</Text>
          </View>
          
          <View style={styles.statItem}>
            <Ionicons name="people-outline" size={18} color="#2196F3" />
            <Text style={styles.statText}>{item.schedules_count} trips</Text>
          </View>
        </View>
        
        <TouchableOpacity style={styles.bookButton}>
          <Text style={styles.bookButtonText}>View Schedules</Text>
          <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderPopularRouteCard = ({ item, index }) => (
    <TouchableOpacity 
      style={styles.popularCard}
      onPress={() => handlePopularRouteSelect(item)}
      activeOpacity={0.8}
    >
      <View style={styles.popularHeader}>
        <View style={[styles.popularNumber, { backgroundColor: index < 3 ? "#FFA500" : "#2196F3" }]}>
          <Text style={styles.popularNumberText}>{index + 1}</Text>
        </View>
        <View style={styles.popularInfo}>
          <Text style={styles.popularName} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.popularRoute}>{item.origin} → {item.destination}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#999" />
      </View>
      
      <View style={styles.popularStats}>
        <View style={styles.popularStat}>
          <Ionicons name="cash-outline" size={16} color="#4CAF50" />
          <Text style={styles.popularStatText}>₹{item.min_fare}</Text>
        </View>
        <View style={styles.popularStat}>
          <Ionicons name="flash-outline" size={16} color="#FFA500" />
          <Text style={styles.popularStatText}>{item.active_schedules} active</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderSliderImage = ({ item, index }) => (
    <View style={styles.slideContainer}>
      <Image 
        source={{ uri: item }}
        style={styles.sliderImage}
      />
      <View style={styles.sliderOverlay}>
        <Text style={styles.sliderText}>Comfortable Bus Travel</Text>
        <Text style={styles.sliderSubText}>Book your journey with ease</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#F7E3B2" barStyle="dark-content" />
      
      <ScrollView 
        ref={scrollViewRef}
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER WITH PROFILE */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.profileContainer}
            onPress={handleProfilePress}
            activeOpacity={0.8}
          >
            <View style={styles.avatarContainer}>
              <Image
                source={{ 
                  uri: userData?.profile_image 
                    ? `http://192.168.1.10:5000${userData.profile_image}`
                    : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                }}
                style={styles.avatar}
              />
              <View style={styles.onlineIndicator} />
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.location}>Welcome to BusBook</Text>
              <Text style={styles.greeting}>
                Hello {userData?.name?.split(" ")[0] || "Guest"}! 👋
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color="#333" />
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationBadgeText}>3</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* WELCOME MESSAGE */}
        <View style={styles.welcomeCard}>
          <View style={styles.welcomeTextContainer}>
            <Text style={styles.welcomeTitle}>Ready for your next journey?</Text>
            <Text style={styles.welcomeSubtitle}>Book buses and travel comfortably</Text>
          </View>
          <Image
            source={{ uri: "https://cdn-icons-png.flaticon.com/512/3097/3097140.png" }}
            style={styles.welcomeIcon}
          />
        </View>

        {/* SEARCH FIELD - Main visible field */}
        <TouchableOpacity 
          style={styles.searchField}
          onPress={() => setShowSearchModal(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="search" size={20} color="#999" />
          <Text style={styles.searchFieldText}>
            {fromLocation && toLocation 
              ? `${fromLocation} → ${toLocation}, ${formatDisplayDate(selectedDate)}`
              : "Search for buses..."
            }
          </Text>
          <Ionicons name="chevron-forward" size={20} color="#333" />
        </TouchableOpacity>

        {/* SEARCH RESULTS - Show between search and slider */}
        {hasSearched && searchResults.length > 0 && (
          <View style={styles.resultsContainer}>
            <View style={styles.resultsHeader}>
              <Text style={styles.resultsTitle}>
                {searchResults.length} Buses Found
              </Text>
              <Text style={styles.resultsSubtitle}>
                {fromLocation} → {toLocation} • {formatDisplayDate(selectedDate)}
              </Text>
            </View>
            
            <FlatList
              data={searchResults}
              renderItem={renderRouteCard}
              keyExtractor={(item) => item.id.toString()}
              scrollEnabled={false}
            />
          </View>
        )}

        {hasSearched && searchResults.length === 0 && (
          <View style={styles.noResultsContainer}>
            <Image 
              source={{ uri: "https://cdn-icons-png.flaticon.com/512/4076/4076478.png" }}
              style={styles.noResultsIcon}
            />
            <Text style={styles.noResultsTitle}>No Buses Found</Text>
            <Text style={styles.noResultsText}>
              Sorry, no buses available for this route on selected date.
            </Text>
            <TouchableOpacity 
              style={styles.searchAgainButton}
              onPress={() => setShowSearchModal(true)}
            >
              <Text style={styles.searchAgainText}>Search Again</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* IMAGE SLIDER */}
        <View style={styles.sliderContainer}>
          <FlatList
            ref={flatListRef}
            data={sliderImages}
            renderItem={renderSliderImage}
            keyExtractor={(item, index) => index.toString()}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { x: scrollX } } }],
              { useNativeDriver: false }
            )}
            onMomentumScrollEnd={(event) => {
              const slideIndex = Math.round(
                event.nativeEvent.contentOffset.x / (width - 32)
              );
              setCurrentSlide(slideIndex);
            }}
          />
          
          {/* Dots Indicator */}
          <View style={styles.dotsContainer}>
            {sliderImages.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  currentSlide === index && styles.activeDot
                ]}
              />
            ))}
          </View>
        </View>

        {/* QUICK ACTIONS */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.quickActionsTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity style={styles.quickActionButton} onPress={() => navigation.navigate("MyBookings")}>
              <View style={[styles.quickActionIcon, { backgroundColor: "#E3F2FD" }]}>
                <Ionicons name="ticket-outline" size={24} color="#1976D2" />
              </View>
              <Text style={styles.quickActionText}>My Bookings</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.quickActionButton} onPress={() => navigation.navigate("SavedRoutes")}>
              <View style={[styles.quickActionIcon, { backgroundColor: "#E8F5E9" }]}>
                <Ionicons name="heart-outline" size={24} color="#388E3C" />
              </View>
              <Text style={styles.quickActionText}>Saved</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.quickActionButton} onPress={() => navigation.navigate("History")}>
              <View style={[styles.quickActionIcon, { backgroundColor: "#FFF3E0" }]}>
                <Ionicons name="time-outline" size={24} color="#F57C00" />
              </View>
              <Text style={styles.quickActionText}>History</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.quickActionButton} onPress={() => navigation.navigate("Offers")}>
              <View style={[styles.quickActionIcon, { backgroundColor: "#FCE4EC" }]}>
                <Ionicons name="gift-outline" size={24} color="#C2185B" />
              </View>
              <Text style={styles.quickActionText}>Offers</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* POPULAR ROUTES */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Routes</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        
        <FlatList
          data={popularRoutes.slice(0, 5)}
          renderItem={renderPopularRouteCard}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
          contentContainerStyle={styles.popularList}
        />
      </ScrollView>

      {/* SEARCH MODAL */}
      <Modal
        visible={showSearchModal}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <TouchableOpacity 
                style={styles.modalCloseButton}
                onPress={() => setShowSearchModal(false)}
              >
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Search Buses</Text>
              <View style={{ width: 40 }} />
            </View>

            {/* Search Form */}
            <View style={styles.modalContent}>
              <View style={styles.inputContainer}>
                <View style={styles.inputIconContainer}>
                  <Ionicons name="location-outline" size={22} color="#4CAF50" />
                </View>
                <TextInput
                  placeholder="From"
                  placeholderTextColor="#999"
                  style={styles.modalInput}
                  value={fromLocation}
                  onChangeText={setFromLocation}
                />
              </View>

              <View style={styles.inputContainer}>
                <View style={styles.inputIconContainer}>
                  <Ionicons name="location-outline" size={22} color="#FF9800" />
                </View>
                <TextInput
                  placeholder="To"
                  placeholderTextColor="#999"
                  style={styles.modalInput}
                  value={toLocation}
                  onChangeText={setToLocation}
                />
              </View>

              {/* Date Selection */}
              <TouchableOpacity 
                style={styles.dateSelector}
                onPress={() => setShowCalendar(true)}
              >
                <View style={styles.inputIconContainer}>
                  <Ionicons name="calendar-outline" size={22} color="#2196F3" />
                </View>
                <View style={styles.dateTextContainer}>
                  <Text style={styles.dateLabel}>Travel Date</Text>
                  <Text style={styles.selectedDate}>
                    {formatDisplayDate(selectedDate)}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#999" />
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.searchButton, isLoading && styles.searchButtonDisabled]}
                onPress={handleSearch}
                disabled={isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <>
                    <Ionicons name="search" size={20} color="#FFFFFF" />
                    <Text style={styles.modalSearchButtonText}>Search Buses</Text>
                  </>
                )}
              </TouchableOpacity>

              {/* Popular Routes in Modal */}
              <Text style={styles.quickSearchTitle}>Quick Search</Text>
              <FlatList
                data={popularRoutes.slice(0, 3)}
                renderItem={({ item }) => (
                  <TouchableOpacity 
                    style={styles.quickRouteCard}
                    onPress={() => {
                      setFromLocation(item.origin);
                      setToLocation(item.destination);
                    }}
                  >
                    <Ionicons name="bus" size={18} color="#4F46E5" />
                    <View style={styles.quickRouteInfo}>
                      <Text style={styles.quickRouteName}>{item.name}</Text>
                      <Text style={styles.quickRouteDetails}>
                        {item.origin} → {item.destination}
                      </Text>
                    </View>
                    <Text style={styles.quickRoutePrice}>₹{item.min_fare}</Text>
                  </TouchableOpacity>
                )}
                keyExtractor={(item) => item.id.toString()}
                scrollEnabled={false}
              />
            </View>
          </View>
        </View>
      </Modal>

      {/* CALENDAR MODAL */}
      <Modal
        visible={showCalendar}
        animationType="fade"
        transparent={true}
      >
        <View style={styles.calendarModalOverlay}>
          <View style={styles.calendarContainer}>
            <View style={styles.calendarHeader}>
              <Text style={styles.calendarTitle}>Select Travel Date</Text>
              <TouchableOpacity 
                style={styles.calendarCloseButton}
                onPress={() => setShowCalendar(false)}
              >
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            
            <Calendar
              onDayPress={(day) => {
                setSelectedDate(new Date(day.dateString));
                setShowCalendar(false);
              }}
              markedDates={{
                [getFormattedDate(selectedDate)]: {
                  selected: true,
                  selectedColor: "#4F46E5",
                  selectedTextColor: "#FFFFFF"
                }
              }}
              theme={{
                backgroundColor: "#FFFFFF",
                calendarBackground: "#FFFFFF",
                textSectionTitleColor: "#94A3B8",
                selectedDayBackgroundColor: "#4F46E5",
                selectedDayTextColor: "#FFFFFF",
                todayTextColor: "#4F46E5",
                dayTextColor: "#1E293B",
                textDisabledColor: "#CBD5E1",
                arrowColor: "#4F46E5",
                monthTextColor: "#1E293B",
                textDayFontWeight: "500",
                textMonthFontWeight: "700",
                textDayHeaderFontWeight: "600"
              }}
            />
            
            <View style={styles.calendarActions}>
              <TouchableOpacity 
                style={styles.todayButton}
                onPress={() => {
                  setSelectedDate(new Date());
                  setShowCalendar(false);
                }}
              >
                <Text style={styles.todayButtonText}>Today</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.tomorrowButton}
                onPress={() => {
                  const tomorrow = new Date();
                  tomorrow.setDate(tomorrow.getDate() + 1);
                  setSelectedDate(tomorrow);
                  setShowCalendar(false);
                }}
              >
                <Text style={styles.tomorrowButtonText}>Tomorrow</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Home;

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
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  avatarContainer: {
    position: "relative",
    marginRight: 12,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: "#FFFFFF",
    backgroundColor: "#F3F4F6",
  },
  onlineIndicator: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#4CAF50",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  userInfo: {
    flex: 1,
  },
  location: {
    fontSize: 12,
    color: "#666",
    marginBottom: 4,
  },
  greeting: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  notificationButton: {
    padding: 8,
    position: "relative",
  },
  notificationBadge: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "#FF5252",
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
  },
  notificationBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "bold",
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
  searchField: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchFieldText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  resultsContainer: {
    marginBottom: 20,
  },
  resultsHeader: {
    marginBottom: 15,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  resultsSubtitle: {
    fontSize: 14,
    color: "#666",
  },
  noResultsContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  noResultsIcon: {
    width: 80,
    height: 80,
    marginBottom: 15,
    tintColor: "#CCC",
  },
  noResultsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#666",
    marginBottom: 8,
  },
  noResultsText: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
    marginBottom: 20,
  },
  searchAgainButton: {
    backgroundColor: "#4F46E5",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  searchAgainText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  sliderContainer: {
    height: 200,
    marginBottom: 20,
    borderRadius: 14,
    overflow: "hidden",
  },
  slideContainer: {
    width: width - 32,
    height: 200,
  },
  sliderImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  sliderOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    padding: 16,
  },
  sliderText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  sliderSubText: {
    fontSize: 14,
    color: "#FFFFFF",
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    position: "absolute",
    bottom: 16,
    left: 0,
    right: 0,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: "#FFFFFF",
    width: 24,
  },
  quickActionsContainer: {
    marginBottom: 20,
  },
  quickActionsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  quickActionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  quickActionButton: {
    width: (width - 48) / 4,
    alignItems: "center",
    marginBottom: 15,
  },
  quickActionIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 12,
    color: "#333",
    fontWeight: "500",
    textAlign: "center",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  seeAllText: {
    fontSize: 14,
    color: "#FF9800",
    fontWeight: "600",
  },
  popularList: {
    paddingBottom: 20,
  },
  popularCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  popularHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  popularNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  popularNumberText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
  popularInfo: {
    flex: 1,
  },
  popularName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  popularRoute: {
    fontSize: 12,
    color: "#666",
  },
  popularStats: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
    paddingTop: 12,
  },
  popularStat: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 20,
  },
  popularStatText: {
    fontSize: 12,
    color: "#333",
    marginLeft: 6,
    fontWeight: "500",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "90%",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  modalCloseButton: {
    padding: 4,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  modalContent: {
    padding: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F8F8",
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  inputIconContainer: {
    marginRight: 12,
  },
  modalInput: {
    flex: 1,
    paddingVertical: 16,
    fontSize: 16,
    color: "#333",
  },
  dateSelector: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F8F8",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  dateTextContainer: {
    flex: 1,
  },
  dateLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 2,
  },
  selectedDate: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  searchButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#4F46E5",
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  searchButtonDisabled: {
    backgroundColor: "#A5B4FC",
  },
  modalSearchButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
  quickSearchTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 12,
  },
  quickRouteCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F8F8",
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  quickRouteInfo: {
    flex: 1,
    marginLeft: 12,
  },
  quickRouteName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 2,
  },
  quickRouteDetails: {
    fontSize: 12,
    color: "#666",
  },
  quickRoutePrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#4F46E5",
  },
  calendarModalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  calendarContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    width: "90%",
    maxWidth: 400,
  },
  calendarHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  calendarTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  calendarCloseButton: {
    padding: 4,
  },
  calendarActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  todayButton: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    paddingVertical: 12,
    borderRadius: 8,
    marginRight: 8,
    alignItems: "center",
  },
  todayButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4F46E5",
  },
  tomorrowButton: {
    flex: 1,
    backgroundColor: "#4F46E5",
    paddingVertical: 12,
    borderRadius: 8,
    marginLeft: 8,
    alignItems: "center",
  },
  tomorrowButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardImageContainer: {
    position: "relative",
  },
  carImage: {
    width: "100%",
    height: 180,
    resizeMode: "cover",
  },
  cardBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "500",
    marginLeft: 4,
  },
  cardInfo: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#666",
  },
  cardPrice: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FF9800",
  },
  cardStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  statText: {
    fontSize: 12,
    color: "#333",
    marginLeft: 6,
    fontWeight: "500",
  },
  bookButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#4CAF50",
    paddingVertical: 14,
    borderRadius: 12,
  },
  bookButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    marginRight: 8,
  },
});