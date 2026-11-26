
import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Text,
  Button,
  Card,
  Chip,
} from 'react-native-paper';
import { signOut } from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { auth, db } from '../firebase/firebaseConfig';

export default function HomeScreen({ navigation }) {
  const user = auth.currentUser;

  useEffect(() => {
    const createProfile = async () => {
      if (!user) return;

      try {
        const userRef = doc(db, 'users', user.uid);
        const userSnapshot = await getDoc(userRef);

        if (!userSnapshot.exists()) {
          await setDoc(userRef, {
            name: user.displayName || 'Student',
            email: user.email,
            role: 'student',
            createdAt: serverTimestamp(),
          });
        }
      } catch (error) {
        Alert.alert('Profile error', error.message);
      }
    };

    createProfile();
  }, [user]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      Alert.alert('Logout error', error.message);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>WELCOME TO</Text>
        <Text style={styles.appName}>CampusPulse</Text>
        <Text style={styles.subtitle}>
          Your campus. Your events. Your experience.
        </Text>
      </View>

      <Card style={styles.welcomeCard}>
        <Card.Content>
          <Text style={styles.welcomeTitle}>
            Hey, {user?.displayName || 'Student'}! 👋
          </Text>
          <Text style={styles.welcomeText}>
            Discover what's happening around your campus
            and never miss an exciting event.
          </Text>
          <Button
            mode="contained"
            buttonColor="#7554D6"
            onPress={() => navigation.navigate('ExploreEvents')}
            style={styles.primaryButton}
          >
            Explore Events
          </Button>
        </Card.Content>
      </Card>

      <Text style={styles.sectionTitle}>What's happening?</Text>

      <Card style={styles.featuredCard}>
        <Card.Content>
          <Chip style={styles.featuredChip} textStyle={{ color: '#7554D6' }}>
            FEATURED
          </Chip>
          <Text style={styles.featuredTitle}>The Campus Stage 🎸</Text>
          <Text style={styles.cardDescription}>
            Get ready for an exciting campus music experience!
          </Text>
          <Button
            mode="text"
            textColor="#7554D6"
            onPress={() => navigation.navigate('ExploreEvents')}
          >
            Discover Event →
          </Button>
        </Card.Content>
      </Card>

      <Text style={styles.sectionTitle}>Explore Categories</Text>

      <View style={styles.categoryContainer}>
        {[
          ['💻', 'Technology'],
          ['⚽', 'Sports'],
          ['🎭', 'Cultural'],
          ['🎵', 'Music'],
        ].map(([emoji, category]) => (
          <Chip
            key={category}
            style={styles.categoryChip}
            textStyle={styles.categoryText}
            onPress={() => navigation.navigate('ExploreEvents')}
          >
            {emoji} {category}
          </Chip>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Your Campus Activities</Text>

      <Card style={styles.activityCard}>
        <Card.Content>
          <Text style={styles.activityTitle}>My Registered Events</Text>
          <Text style={styles.cardDescription}>
            Keep track of all the events you've signed up for.
          </Text>
          <Button
            mode="contained"
            buttonColor="#7554D6"
            onPress={() => navigation.navigate('MyEvents')}
          >
            View My Events
          </Button>
        </Card.Content>
      </Card>

      <Card style={styles.weatherCard}>
        <Card.Content>
          <Text style={styles.activityTitle}>Campus Weather ☀️</Text>
          <Text style={styles.cardDescription}>
            Check the latest weather conditions.
          </Text>
          <Button
            mode="outlined"
            textColor="#7554D6"
            onPress={() => navigation.navigate('Weather')}
          >
            Check Weather
          </Button>
        </Card.Content>
      </Card>

      <Button
        mode="text"
        textColor="#7554D6"
        onPress={handleLogout}
        style={styles.logoutButton}
      >
        Logout
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5FF',
    padding: 20,
  },
  header: {
    marginTop: 45,
    marginBottom: 25,
  },
  greeting: {
    color: '#9275FF',
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  appName: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#7554D6',
    marginTop: 5,
  },
  subtitle: {
    color: '#777',
    marginTop: 5,
  },
  welcomeCard: {
    backgroundColor: '#EAE3FF',
    borderRadius: 18,
    marginBottom: 28,
  },
  welcomeTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#28105E',
    marginBottom: 10,
  },
  welcomeText: {
    color: '#51466B',
    lineHeight: 22,
    marginBottom: 18,
  },
  primaryButton: {
    borderRadius: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#28105E',
    marginBottom: 14,
  },
  featuredCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 28,
  },
  featuredChip: {
    alignSelf: 'flex-start',
    backgroundColor: '#EAE3FF',
    marginBottom: 12,
  },
  featuredTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#28105E',
  },
  cardDescription: {
    color: '#777',
    marginTop: 8,
    marginBottom: 12,
    lineHeight: 21,
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 28,
  },
  categoryChip: {
    backgroundColor: '#EAE3FF',
  },
  categoryText: {
    color: '#7554D6',
    fontWeight: '600',
  },
  activityCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 15,
  },
  weatherCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 15,
  },
  activityTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#28105E',
  },
  logoutButton: {
    marginTop: 15,
    marginBottom: 30,
  },
});
