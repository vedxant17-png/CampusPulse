
import React, { useState, useCallback } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, Button, ActivityIndicator } from 'react-native-paper';

import { collection, getDocs, query, where } from 'firebase/firestore';
import { useFocusEffect } from '@react-navigation/native';

import { auth, db } from '../firebase/firebaseConfig';

export default function MyEventsScreen({ navigation }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyEvents = async () => {
    try {
      const user = auth.currentUser;

      if (!user) return;

      setLoading(true);

      const q = query(
        collection(db, 'registrations'),
        where('userId', '==', user.uid)
      );

      const snapshot = await getDocs(q);

      const registeredEvents = snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
      }));

      setEvents(registeredEvents);
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchMyEvents();
    }, [])
  );

  return (
    <ScrollView style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        My Events
      </Text>

      <Text variant="bodyMedium" style={styles.subtitle}>
        Events you have successfully registered for.
      </Text>

      {loading ? (
        <ActivityIndicator size="large" color="#9275FF" />
      ) : events.length === 0 ? (
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleMedium">
              No registrations yet
            </Text>
            <Text>
              Explore events and register to see them here.
            </Text>
          </Card.Content>
        </Card>
      ) : (
        events.map((event) => (
          <Card key={event.id} style={styles.card}>
            <Card.Content>
              <Text variant="titleLarge" style={styles.eventTitle}>
                {event.eventTitle}
              </Text>

              <Text style={styles.info}>
                Date: {event.eventDate}
              </Text>

              <Text style={styles.info}>
                Venue: {event.venue}
              </Text>

              <Text style={styles.success}>
                ✓ Registration Confirmed
              </Text>
            </Card.Content>
          </Card>
        ))
      )}

      <Button
        mode="contained"
        style={styles.button}
        onPress={() => navigation.navigate('ExploreEvents')}
      >
        Explore More Events
      </Button>

      <Button
        mode="text"
        onPress={() => navigation.navigate('Home')}
      >
        Back to Home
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
  title: {
    fontWeight: 'bold',
    marginTop: 35,
    marginBottom: 8,
  },
  subtitle: {
    marginBottom: 25,
    color: '#666',
  },
  card: {
    marginBottom: 15,
    borderRadius: 14,
  },
  eventTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
  },
  info: {
    marginBottom: 8,
  },
  success: {
    color: 'green',
    marginTop: 10,
    fontWeight: 'bold',
  },
  button: {
    marginTop: 15,
    marginBottom: 10,
    paddingVertical: 5,
  },
});
