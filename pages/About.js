import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  StatusBar,
  Dimensions,
  Linking,
  TouchableOpacity,
} from "react-native";
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const About = ({ navigation }) => {
  const openURL = (url) => {
    Linking.openURL(url).catch((err) => console.error("Failed to open URL:", err));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#F7E3B2" barStyle="dark-content" />
      
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Image
            source={{ uri: "https://images.unsplash.com/photo-1534030665069-90e016e995e5?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }}
            style={styles.heroImage}
          />
          <View style={styles.heroOverlay}>
            <Text style={styles.heroTitle}>About BusBook</Text>
            <Text style={styles.heroSubtitle}>Making travel simple, safe, and enjoyable</Text>
          </View>
        </View>

        {/* Mission Statement */}
        <View style={styles.missionSection}>
          <View style={styles.missionContent}>
            <View style={styles.missionIconContainer}>
              <MaterialCommunityIcons name="bus" size={32} color="#4F46E5" />
            </View>
            <Text style={styles.missionTitle}>Our Mission</Text>
            <Text style={styles.missionText}>
              To revolutionize bus travel by providing a seamless, reliable, and comfortable 
              booking experience for millions of travelers across India.
            </Text>
          </View>
          <Image
            source={{ uri: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }}
            style={styles.missionImage}
          />
        </View>

        {/* Stats Section */}
        <View style={styles.statsSection}>
          <View style={styles.statItem}>
            <View style={[styles.statIconContainer, { backgroundColor: "#E0E7FF" }]}>
              <Ionicons name="people" size={28} color="#4F46E5" />
            </View>
            <Text style={styles.statNumber}>1M+</Text>
            <Text style={styles.statLabel}>Happy Travelers</Text>
          </View>
          
          <View style={styles.statItem}>
            <View style={[styles.statIconContainer, { backgroundColor: "#D1FAE5" }]}>
              <MaterialCommunityIcons name="bus-multiple" size={28} color="#10B981" />
            </View>
            <Text style={styles.statNumber}>500+</Text>
            <Text style={styles.statLabel}>Bus Partners</Text>
          </View>
          
          <View style={styles.statItem}>
            <View style={[styles.statIconContainer, { backgroundColor: "#FEF3C7" }]}>
              <MaterialCommunityIcons name="map-marker-path" size={28} color="#F59E0B" />
            </View>
            <Text style={styles.statNumber}>1000+</Text>
            <Text style={styles.statLabel}>Routes Covered</Text>
          </View>
        </View>

        {/* Why Choose Us */}
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Why Choose BusBook</Text>
          
          <View style={styles.featuresGrid}>
            <View style={styles.featureCard}>
              <Image
                source={{ uri: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3" }}
                style={styles.featureImage}
              />
              <View style={styles.featureContent}>
                <View style={[styles.featureIcon, { backgroundColor: "#E0E7FF" }]}>
                  <Ionicons name="shield-checkmark" size={24} color="#4F46E5" />
                </View>
                <Text style={styles.featureTitle}>Safe Travel</Text>
                <Text style={styles.featureText}>
                  GPS tracking, verified drivers, and 24/7 emergency support
                </Text>
              </View>
            </View>
            
            <View style={styles.featureCard}>
              <Image
                source={{ uri: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1558&auto=format&fit=crop&ixlib=rb-4.0.3" }}
                style={styles.featureImage}
              />
              <View style={styles.featureContent}>
                <View style={[styles.featureIcon, { backgroundColor: "#D1FAE5" }]}>
                  <MaterialCommunityIcons name="seat-recline-extra" size={24} color="#10B981" />
                </View>
                <Text style={styles.featureTitle}>Comfort First</Text>
                <Text style={styles.featureText}>
                  AC buses, comfortable seats, and onboard entertainment
                </Text>
              </View>
            </View>
            
            <View style={styles.featureCard}>
              <Image
                source={{ uri: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3" }}
                style={styles.featureImage}
              />
              <View style={styles.featureContent}>
                <View style={[styles.featureIcon, { backgroundColor: "#FEF3C7" }]}>
                  <Ionicons name="time" size={24} color="#F59E0B" />
                </View>
                <Text style={styles.featureTitle}>On-Time Service</Text>
                <Text style={styles.featureText}>
                  95% on-time departure rate with real-time tracking
                </Text>
              </View>
            </View>
            
            <View style={styles.featureCard}>
              <Image
                source={{ uri: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3" }}
                style={styles.featureImage}
              />
              <View style={styles.featureContent}>
                <View style={[styles.featureIcon, { backgroundColor: "#FCE7F3" }]}>
                  <MaterialCommunityIcons name="headphones" size={24} color="#DB2777" />
                </View>
                <Text style={styles.featureTitle}>24/7 Support</Text>
                <Text style={styles.featureText}>
                  Round-the-clock customer support for all your travel needs
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Journey Timeline */}
        <View style={styles.timelineSection}>
          <Text style={styles.sectionTitle}>Our Journey</Text>
          
          <View style={styles.timeline}>
            <View style={styles.timelineItem}>
              <View style={[styles.timelineDot, { backgroundColor: "#4F46E5" }]} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineYear}>2020</Text>
                <Text style={styles.timelineTitle}>Started with a Vision</Text>
                <Text style={styles.timelineText}>
                  Launched with 50 buses across Maharashtra
                </Text>
              </View>
              <Image
                source={{ uri: "https://images.unsplash.com/photo-1599236449652-f2a3d5951d3a?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3" }}
                style={styles.timelineImage}
              />
            </View>
            
            <View style={styles.timelineConnector} />
            
            <View style={styles.timelineItem}>
              <View style={[styles.timelineDot, { backgroundColor: "#10B981" }]} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineYear}>2022</Text>
                <Text style={styles.timelineTitle}>Expanded Network</Text>
                <Text style={styles.timelineText}>
                  Covered 5 states with 300+ bus partners
                </Text>
              </View>
              <Image
                source={{ uri: "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.0.3" }}
                style={styles.timelineImage}
              />
            </View>
            
            <View style={styles.timelineConnector} />
            
            <View style={styles.timelineItem}>
              <View style={[styles.timelineDot, { backgroundColor: "#F59E0B" }]} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineYear}>2024</Text>
                <Text style={styles.timelineTitle}>National Presence</Text>
                <Text style={styles.timelineText}>
                  Serving 15+ states with 1M+ happy customers
                </Text>
              </View>
              <Image
                source={{ uri: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }}
                style={styles.timelineImage}
              />
            </View>
          </View>
        </View>

        {/* Team Section */}
        <View style={styles.teamSection}>
          <Text style={styles.sectionTitle}>Meet Our Team</Text>
          
          <View style={styles.teamGrid}>
            <View style={styles.teamMember}>
              <Image
                source={{ uri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3" }}
                style={styles.memberImage}
              />
              <Text style={styles.memberName}>Rajesh Kumar</Text>
              <Text style={styles.memberRole}>CEO & Founder</Text>
              <View style={styles.socialIcons}>
                <TouchableOpacity onPress={() => openURL("https://twitter.com")}>
                  <Ionicons name="logo-twitter" size={16} color="#4F46E5" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => openURL("https://linkedin.com")}>
                  <Ionicons name="logo-linkedin" size={16} color="#4F46E5" />
                </TouchableOpacity>
              </View>
            </View>
            
            <View style={styles.teamMember}>
              <Image
                source={{ uri: "https://images.unsplash.com/photo-1494790108755-2616b786d4c4?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3" }}
                style={styles.memberImage}
              />
              <Text style={styles.memberName}>Priya Sharma</Text>
              <Text style={styles.memberRole}>Operations Head</Text>
              <View style={styles.socialIcons}>
                <TouchableOpacity onPress={() => openURL("https://twitter.com")}>
                  <Ionicons name="logo-twitter" size={16} color="#4F46E5" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => openURL("https://linkedin.com")}>
                  <Ionicons name="logo-linkedin" size={16} color="#4F46E5" />
                </TouchableOpacity>
              </View>
            </View>
            
            <View style={styles.teamMember}>
              <Image
                source={{ uri: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3" }}
                style={styles.memberImage}
              />
              <Text style={styles.memberName}>Arjun Patel</Text>
              <Text style={styles.memberRole}>Tech Lead</Text>
              <View style={styles.socialIcons}>
                <TouchableOpacity onPress={() => openURL("https://twitter.com")}>
                  <Ionicons name="logo-twitter" size={16} color="#4F46E5" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => openURL("https://linkedin.com")}>
                  <Ionicons name="logo-linkedin" size={16} color="#4F46E5" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* Contact Section */}
        <View style={styles.contactSection}>
          <Image
            source={{ uri: "https://images.unsplash.com/photo-1534531173927-aeb928d54385?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3" }}
            style={styles.contactImage}
          />
          <View style={styles.contactOverlay}>
            <Text style={styles.contactTitle}>Get in Touch</Text>
            <Text style={styles.contactText}>
              Have questions or feedback? We'd love to hear from you.
            </Text>
            
            <View style={styles.contactInfo}>
              <View style={styles.contactItem}>
                <Ionicons name="mail" size={20} color="#4F46E5" />
                <Text style={styles.contactDetail}>support@busbook.com</Text>
              </View>
              
              <View style={styles.contactItem}>
                <Ionicons name="call" size={20} color="#4F46E5" />
                <Text style={styles.contactDetail}>+91 1800-123-4567</Text>
              </View>
              
              <View style={styles.contactItem}>
                <Ionicons name="location" size={20} color="#4F46E5" />
                <Text style={styles.contactDetail}>Mumbai, Maharashtra</Text>
              </View>
            </View>
          </View>
        </View>

       
      </ScrollView>
    </SafeAreaView>
  );
};

export default About;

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
  // Hero Section
  heroSection: {
    width: width,
    height: 300,
    position: "relative",
    marginBottom: 24,
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    padding: 24,
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 18,
    color: "rgba(255, 255, 255, 0.9)",
  },
  // Mission Section
  missionSection: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  missionContent: {
    flex: 1,
    marginRight: 16,
  },
  missionIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#E0E7FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  missionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
  },
  missionText: {
    fontSize: 16,
    color: "#666",
    lineHeight: 24,
  },
  missionImage: {
    width: 120,
    height: 120,
    borderRadius: 20,
  },
  // Stats Section
  statsSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
    marginHorizontal: 8,
  },
  statIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
  // Features Section
  featuresSection: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 24,
  },
  featuresGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  featureCard: {
    width: (width - 40) / 2 - 8,
    marginBottom: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    overflow: "hidden",
  },
  featureImage: {
    width: "100%",
    height: 100,
  },
  featureContent: {
    padding: 12,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  featureText: {
    fontSize: 12,
    color: "#666",
    lineHeight: 16,
  },
  // Timeline Section
  timelineSection: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  timeline: {
    marginTop: 16,
  },
  timelineItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  timelineDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 16,
  },
  timelineContent: {
    flex: 1,
    marginRight: 16,
  },
  timelineYear: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#4F46E5",
    marginBottom: 4,
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  timelineText: {
    fontSize: 14,
    color: "#666",
  },
  timelineImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  timelineConnector: {
    width: 2,
    height: 20,
    backgroundColor: "#E5E7EB",
    marginLeft: 7,
    marginBottom: 16,
  },
  // Team Section
  teamSection: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  teamGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  teamMember: {
    width: (width - 40) / 3 - 8,
    alignItems: "center",
  },
  memberImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
  },
  memberName: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
    textAlign: "center",
  },
  memberRole: {
    fontSize: 12,
    color: "#666",
    marginBottom: 8,
    textAlign: "center",
  },
  socialIcons: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  // Contact Section
  contactSection: {
    height: 300,
    position: "relative",
    marginBottom: 32,
  },
  contactImage: {
    width: width,
    height: "100%",
  },
  contactOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  contactTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 12,
  },
  contactText: {
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.9)",
    marginBottom: 24,
  },
  contactInfo: {
    gap: 12,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  contactDetail: {
    fontSize: 16,
    color: "#FFFFFF",
    marginLeft: 12,
  },
  // Footer
  footer: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    paddingVertical: 32,
  },
  footerContent: {
    alignItems: "center",
  },
  footerLogo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  footerLogoText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#4F46E5",
    marginLeft: 8,
  },
  footerTagline: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 20,
  },
  footerSocial: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
    marginBottom: 20,
  },
  socialButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },
  copyright: {
    fontSize: 12,
    color: "#999",
    textAlign: "center",
  },
});