
import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Chip, Searchbar, Button } from 'react-native-paper';

const events = [
  {
    id: '1',
    title: 'The Campus Stage',
    category: 'Music',
    date: '28 November 2026',
    location: 'College Auditorium',
    emoji: '🎸',
    description: 'A night of music, performances and unforgettable memories.',
  },
  {
    id: '2',
    title: 'CodeStorm 2026',
    category: 'Technology',
    date: '30 November 2026',
    location: 'Computer Department',
    emoji: '💻',
    description: 'A coding competition for creative and innovative minds.',
  },
  {
    id: '3',
    title: 'Inter-College Football',
    category: 'Sports',
    date: '2 December 2026',
    location: 'College Ground',
    emoji: '⚽',
    description: 'Bring your team spirit and cheer for your college.',
  },
  {
    id: '4',
    title: 'Cultural Fiesta',
    category: 'Cultural',
    date: '5 December 2026',
    location: 'Main Auditorium',
    emoji: '🎭',
    description: 'Celebrate talent, creativity, dance and culture.',
  },
];

const categories = ['All', 'Music', 'Technology', 'Sports', 'Cultural'];

export default function ExploreEventsScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filteredEvents = events.filter((event) => {
    const matchesCategory =
      selectedCategory === 'All' || event.category === selectedCategory;

    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.location.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.eyebrow}>CAMPUSPULSE</Text>
      <Text style={styles.heading}>Explore Events</Text>
      <Text style={styles.subtitle}>
        Find something exciting happening around your campus.
      </Text>

      <Searchbar
        placeholder="Search events..."
        value={search}
        onChangeText={setSearch}
        style={styles.search}
        inputStyle={{ color: '#FFFFFF' }}
        iconColor="#BBAAFF"
        placeholderTextColor="#9999AE"
      />

      <Text style={styles.sectionTitle}>Categories</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryList}
      >
        {categories.map((category) => (
          <Chip
            key={category}
            selected={selectedCategory === category}
            onPress={() => setSelectedCategory(category)}
            style={[
              styles.categoryChip,
              selectedCategory === category && styles.selectedChip,
            ]}
            textStyle={{
              color: selectedCategory === category ? '#FFFFFF' : '#C4C4D5',
            }}
          >
            {category}
          </Chip>
        ))}
      </ScrollView>

      <View style={styles.eventsHeader}>
        <Text style={styles.sectionTitle}>Upcoming Events</Text>
        <Text style={styles.count}>{filteredEvents.length} events</Text>
      </View>

      {filteredEvents.length === 0 ? (
        <Text style={styles.empty}>
          No events found. Try another search.
        </Text>
      ) : (
        filteredEvents.map((event) => (
          <Card key={event.id} style={styles.eventCard}>
            <Card.Content>
              <View style={styles.eventTop}>
                <Text style={styles.emoji}>{event.emoji}</Text>
                <Chip style={styles.eventCategory}>
                  {event.category}
                </Chip>
              </View>

              <Text style={styles.eventTitle}>{event.title}</Text>

              <Text style={styles.eventDescription}>
                {event.description}
              </Text>

              <Text style={styles.eventInfo}>📅 {event.date}</Text>
              <Text style={styles.eventInfo}>📍 {event.location}</Text>

              <Button
                mode="contained"
                buttonColor="#9275FF"
                style={styles.detailsButton}
                onPress={() =>
                  navigation.navigate('EventDetails', { event })
                }
              >
                View Details
              </Button>
            </Card.Content>
          </Card>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101126',
    padding: 22,
  },
  eyebrow: {
    color: '#A995FF',
    fontWeight: 'bold',
    letterSpacing: 2,
    fontSize: 11,
    marginTop: 30,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '900',
    marginTop: 10,
  },
  subtitle: {
    color: '#A5A6BA',
    marginTop: 9,
    lineHeight: 21,
    marginBottom: 22,
  },
  search: {
    backgroundColor: '#20213D',
    borderRadius: 14,
    marginBottom: 25,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  categoryList: {
    marginBottom: 27,
  },
  categoryChip: {
    backgroundColor: '#292944',
    marginRight: 9,
  },
  selectedChip: {
    backgroundColor: '#7255D9',
  },
  eventsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  count: {
    color: '#A995FF',
    marginBottom: 15,
  },
  eventCard: {
    backgroundColor: '#20213D',
    borderRadius: 18,
    marginBottom: 18,
  },
  eventTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 38,
  },
  eventCategory: {
    backgroundColor: '#353052',
  },
  eventTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 15,
  },
  eventDescription: {
    color: '#B3B4C8',
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 14,
  },
  eventInfo: {
    color: '#C6B8FF',
    fontSize: 12,
    marginTop: 7,
  },
  detailsButton: {
    borderRadius: 10,
    marginTop: 17,
  },
  empty: {
    color: '#A5A6BA',
    textAlign: 'center',
    marginTop: 30,
  },
});
