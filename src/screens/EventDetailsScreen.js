
import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, Card, Button, Chip } from 'react-native-paper';

import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase/firebaseConfig';

export default function EventDetailsScreen({ route, navigation }) {
  const { event } = route.params;
  const [loading, setLoading] = useState(false);

  const handleRegistration = async () => {
    const user = auth.currentUser;

    if (!user) {
      Alert.alert('Login required', 'Please log in first.');
      return;
    }

    try {
      setLoading(true);

      const registrationId = `${user.uid}_${event.id || event.title}`;

      const registrationData = {
        userId: user.uid,
        eventId: event.id || event.title,
        eventTitle: event.title,
        eventDate: event.date || 'Date to be announced',
        venue: event.venue || event.location || 'To be announced',
        registeredAt: serverTimestamp(),
      };

      await setDoc(
        doc(db, 'registrations', registrationId),
        registrationData
      );

      Alert.alert(
        'Registration Successful!',
        'You have successfully registered for this event.',
        [
          {
            text: 'View My Events',
            onPress: () => navigation.navigate('MyEvents'),
          },
        ]
      );
    } catch (error) {
      Alert.alert('Registration Failed', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineMedium" style={styles.title}>
            {event.emoji} {event.title}
          </Text>

          <Chip style={styles.chip}>
            {event.category}
          </Chip>

          <Text variant="titleMedium" style={styles.info}>
            Date: {event.date || 'To be announced'}
          </Text>

          <Text variant="titleMedium" style={styles.info}>
            Venue: {event.venue || event.location || 'To be announced'}
          </Text>

          <Text variant="bodyLarge" style={styles.description}>
            Join us for {event.title}! Be part of this exciting campus event
            and enjoy an amazing experience with fellow students.
          </Text>

          <Button
            mode="contained"
            onPress={handleRegistration}
            loading={loading}
            disabled={loading}
            style={styles.button}
          >
            Register for Event
          </Button>

          <Button
            mode="text"
            onPress={() => navigation.goBack()}
          >
            Back to Events
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5FF',
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    padding: 10,
    borderRadius: 16,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 15,
  },
  chip: {
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  info: {
    marginBottom: 12,
  },
  description: {
    marginTop: 15,
    marginBottom: 25,
    lineHeight: 24,
  },
  button: {
    marginBottom: 10,
    paddingVertical: 5,
  },
});
