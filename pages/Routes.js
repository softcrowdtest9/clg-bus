import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  StatusBar,
  RefreshControl,
  Dimensions,
  Image,
  ImageBackground,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import axios from "axios";

const { width } = Dimensions.get("window");

const Routes = ({ navigation }) => {
  const [routes, setRoutes] = useState([]);
  const [filteredRoutes, setFilteredRoutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchRoutes();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredRoutes(routes);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = routes.filter(route =>
        route.name.toLowerCase().includes(query) ||
        route.origin.toLowerCase().includes(query) ||
        route.destination.toLowerCase().includes(query)
      );
      setFilteredRoutes(filtered);
    }
  }, [searchQuery, routes]);

  const fetchRoutes = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://192.168.1.10:5000/api/routes");
      
      if (response.data.status === "success") {
        const sortedRoutes = response.data.data.sort((a, b) => 
          b.active_schedules - a.active_schedules
        );
        setRoutes(sortedRoutes);
        setFilteredRoutes(sortedRoutes);
      }
    } catch (error) {
      console.log("Error fetching routes:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchRoutes();
  };

  const getRouteImage = (route) => {
    const routeImages = [
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://plus.unsplash.com/premium_photo-1661963542752-9a8a1d72fb28?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0",
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?q=80&w=1468&auto=format&fit=crop&ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1534215754734-18e55d13e346?q=80&w=1476&auto=format&fit=crop&ixlib=rb-4.0.3",
      "https://images.unsplash.com/photo-1475070929565-c985b496cb9f?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3",
    ];
    
    return routeImages[route.id % routeImages.length];
  };

  const getRouteColor = (route) => {
    if (route.name.toLowerCase().includes("express")) return "#4F46E5";
    if (route.name.toLowerCase().includes("local")) return "#10B981";
    if (route.distance > 150) return "#F59E0B";
    return "#8B5CF6";
  };

  const getRouteTypeIcon = (route) => {
    if (route.name.toLowerCase().includes("express")) return "rocket";
    if (route.name.toLowerCase().includes("local")) return "map-marker-radius";
    if (route.distance > 150) return "road-variant";
    return "bus";
  };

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
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Header - Full Width */}
        <View style={styles.heroContainer}>
          <ImageBackground
            source={{ uri: "https://images.unsplash.com/photo-1718724588305-fbc4d628d0f9?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }}
            style={styles.heroImage}
          >
            <View style={styles.heroOverlay}>
              <Text style={styles.heroTitle}>Discover Routes</Text>
              <Text style={styles.heroSubtitle}>
                Explore {routes.length} scenic bus routes across cities
              </Text>
            </View>
          </ImageBackground>
        </View>

        

        {/* Stats Overview */}
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { backgroundColor: "#E0E7FF" }]}>
            <MaterialCommunityIcons name="routes" size={24} color="#4F46E5" />
            <View style={styles.statInfo}>
              <Text style={[styles.statNumber, { color: "#4F46E5" }]}>{routes.length}</Text>
              <Text style={styles.statLabel}>Total Routes</Text>
            </View>
          </View>
          
          <View style={[styles.statCard, { backgroundColor: "#D1FAE5" }]}>
            <Ionicons name="flash" size={24} color="#10B981" />
            <View style={styles.statInfo}>
              <Text style={[styles.statNumber, { color: "#10B981" }]}>
                {routes.filter(r => r.active_schedules > 0).length}
              </Text>
              <Text style={styles.statLabel}>Active Now</Text>
            </View>
          </View>
        </View>

        {/* Routes List Header */}
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Popular Routes</Text>
          <Text style={styles.listSubtitle}>
            {searchQuery.trim() !== "" 
              ? `Found ${filteredRoutes.length} matching routes`
              : "Most booked routes this month"}
          </Text>
        </View>

        {/* Routes List */}
        <View style={styles.routesContainer}>
          {filteredRoutes.map((route, index) => {
            const routeColor = getRouteColor(route);
            const routeTypeIcon = getRouteTypeIcon(route);
            
            return (
              <View key={route.id} style={styles.routeItem}>
                {/* Route Header */}
                <View style={styles.routeHeader}>
                  <View style={styles.routeTitleContainer}>
                    <View style={[styles.routeIconContainer, { backgroundColor: `${routeColor}20` }]}>
                      <MaterialCommunityIcons 
                        name={routeTypeIcon} 
                        size={20} 
                        color={routeColor} 
                      />
                    </View>
                    <View>
                      <Text style={styles.routeName}>{route.name}</Text>
                      <View style={styles.routeStatus}>
                        <View style={[
                          styles.activeDot, 
                          { backgroundColor: route.active_schedules > 0 ? "#10B981" : "#94A3B8" }
                        ]} />
                        <Text style={[
                          styles.activeText,
                          { color: route.active_schedules > 0 ? "#10B981" : "#94A3B8" }
                        ]}>
                          {route.active_schedules > 0 ? `● ${route.active_schedules} trips today` : 'No trips today'}
                        </Text>
                      </View>
                    </View>
                  </View>
                  
                  <View style={[styles.routeBadge, { backgroundColor: `${routeColor}15` }]}>
                    <Text style={[styles.routeBadgeText, { color: routeColor }]}>
                      {route.distance < 100 ? 'SHORT' : 'LONG'}
                    </Text>
                  </View>
                </View>

                {/* Route Image and Info */}
                <View style={styles.routeContent}>
                  <Image 
                    source={{ uri: getRouteImage(route) }}
                    style={styles.routeImage}
                  />
                  
                  <View style={styles.routeInfo}>
                    {/* Route Path */}
                    <View style={styles.routePath}>
                      <View style={styles.locationSection}>
                        <View style={styles.locationHeader}>
                          <View style={[styles.locationDot, { backgroundColor: "#4CAF50" }]} />
                          <Text style={styles.locationLabel}>ORIGIN</Text>
                        </View>
                        <Text style={styles.locationText}>{route.origin}</Text>
                      </View>
                      
                      <View style={styles.distanceContainer}>
                        <View style={styles.distanceLine} />
                        <View style={styles.distanceInfo}>
                          <Ionicons name="time-outline" size={12} color="#666" />
                          <Text style={styles.distanceText}>{route.duration} hrs</Text>
                          <View style={styles.distanceSeparator} />
                          <MaterialCommunityIcons name="map-marker-distance" size={12} color="#666" />
                          <Text style={styles.distanceText}>{route.distance} km</Text>
                        </View>
                        <View style={styles.distanceLine} />
                      </View>
                      
                      <View style={styles.locationSection}>
                        <View style={styles.locationHeader}>
                          <View style={[styles.locationDot, { backgroundColor: "#FF9800" }]} />
                          <Text style={styles.locationLabel}>DESTINATION</Text>
                        </View>
                        <Text style={styles.locationText}>{route.destination}</Text>
                      </View>
                    </View>

                    {/* Route Details */}
                    <View style={styles.detailsRow}>
                      <View style={styles.detailItem}>
                        <MaterialCommunityIcons name="currency-inr" size={16} color="#10B981" />
                        <View>
                          <Text style={styles.detailLabel}>Fare starts from</Text>
                          <Text style={styles.detailValue}>
                            ₹{route.min_fare > 0 ? route.min_fare : "Not set"}
                          </Text>
                        </View>
                      </View>
                      
                      <View style={styles.detailItem}>
                        <MaterialCommunityIcons name="bus-stop" size={16} color="#8B5CF6" />
                        <View>
                          <Text style={styles.detailLabel}>Stops</Text>
                          <Text style={styles.detailValue}>
                            {route.stops_count} stops
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>
                </View>

                {/* Route Description */}
                {route.description && (
                  <View style={[styles.descriptionContainer, { backgroundColor: `${routeColor}10` }]}>
                    <MaterialCommunityIcons 
                      name="information-outline" 
                      size={16} 
                      color={routeColor} 
                      style={styles.descriptionIcon}
                    />
                    <Text style={[styles.descriptionText, { color: routeColor }]}>
                      {route.description}
                    </Text>
                  </View>
                )}
              </View>
            );
          })}
          
          {filteredRoutes.length === 0 && (
            <View style={styles.emptyContainer}>
              <Image 
                source={{ uri: "https://cdn-icons-png.flaticon.com/512/839/839860.png" }}
                style={styles.emptyImage}
              />
              <Text style={styles.emptyTitle}>No routes found</Text>
              <Text style={styles.emptyText}>
                {searchQuery.trim() !== "" 
                  ? "Try searching for a different route or city"
                  : "Routes will appear here soon"}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Routes;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F7E3B2",
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  heroContainer: {
    width: width,
    marginBottom: 24,
  },
  heroImage: {
    width: width,
    height: 200,
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.9)",
  },
  searchSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12, // Reduced height
    height: 52, // Fixed smaller height
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
    paddingVertical: 0, // Remove extra padding
  },
  clearIcon: {
    marginLeft: 8,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    marginHorizontal: 6,
  },
  statInfo: {
    marginLeft: 12,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    fontWeight: "500",
  },
  listHeader: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  listTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  listSubtitle: {
    fontSize: 14,
    color: "#666",
  },
  routesContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  routeItem: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    marginBottom: 16,
    padding: 0,
    overflow: "hidden",
  },
  routeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  routeTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  routeIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  routeName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  routeStatus: {
    flexDirection: "row",
    alignItems: "center",
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  activeText: {
    fontSize: 11,
    fontWeight: "500",
  },
  routeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  routeBadgeText: {
    fontSize: 9,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  routeContent: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  routeImage: {
    width: 90,
    height: 90,
    borderRadius: 12,
    marginRight: 12,
  },
  routeInfo: {
    flex: 1,
  },
  routePath: {
    marginBottom: 12,
  },
  locationSection: {
    marginBottom: 6,
  },
  locationHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 2,
  },
  locationDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  locationLabel: {
    fontSize: 9,
    color: "#666",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  locationText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    paddingLeft: 12,
  },
  distanceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 4,
  },
  distanceLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#E2E8F0",
  },
  distanceInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 8,
  },
  distanceText: {
    fontSize: 10,
    color: "#666",
    fontWeight: "600",
    marginHorizontal: 4,
  },
  distanceSeparator: {
    width: 1,
    height: 10,
    backgroundColor: "#E2E8F0",
    marginHorizontal: 6,
  },
  detailsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  detailLabel: {
    fontSize: 9,
    color: "#666",
    textTransform: "uppercase",
    fontWeight: "600",
    marginLeft: 6,
    marginBottom: 1,
  },
  detailValue: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#333",
    marginLeft: 6,
  },
  descriptionContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  descriptionIcon: {
    marginRight: 8,
  },
  descriptionText: {
    flex: 1,
    fontSize: 12,
    fontWeight: "500",
    lineHeight: 16,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingHorizontal: 20,
  },
  emptyImage: {
    width: 100,
    height: 100,
    marginBottom: 16,
    tintColor: "#CCC",
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#666",
    marginBottom: 8,
    textAlign: "center",
  },
  emptyText: {
    fontSize: 13,
    color: "#999",
    textAlign: "center",
    lineHeight: 18,
  },
});