
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Button, ActivityIndicator } from 'react-native-paper';

export default function WeatherScreen({ navigation }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(
        'https://api.open-meteo.com/v1/forecast?latitude=15.45&longitude=74.02&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=Asia%2FKolkata'
      );

      if (!response.ok) {
        throw new Error('Unable to fetch weather data.');
      }

      const data = await response.json();
      setWeather(data.current);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  const getWeatherDescription = (code) => {
    if (code === 0) return 'Clear Sky ☀️';
    if ([1, 2, 3].includes(code)) return 'Partly Cloudy 🌤️';
    if ([45, 48].includes(code)) return 'Foggy 🌫️';
    if ([51, 53, 55, 61, 63, 65].includes(code)) return 'Rainy 🌧️';
    if ([71, 73, 75].includes(code)) return 'Snowy ❄️';
    if ([80, 81, 82].includes(code)) return 'Rain Showers 🌦️';
    if ([95, 96, 99].includes(code)) return 'Thunderstorm ⛈️';
    return 'Weather information';
  };

  return (
    <ScrollView style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        Campus Weather
      </Text>

      <Text variant="bodyMedium" style={styles.subtitle}>
        Live weather information for the Goa campus area.
      </Text>

      {loading ? (
        <ActivityIndicator size="large" color="#9275FF" />
      ) : error ? (
        <Card style={styles.card}>
          <Card.Content>
            <Text>{error}</Text>
            <Button onPress={fetchWeather}>Try Again</Button>
          </Card.Content>
        </Card>
      ) : weather ? (
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="headlineSmall">
              {getWeatherDescription(weather.weather_code)}
            </Text>

            <Text variant="displayLarge" style={styles.temperature}>
              {weather.temperature_2m}°C
            </Text>

            <Text style={styles.info}>
              Feels like: {weather.apparent_temperature}°C
            </Text>

            <Text style={styles.info}>
              Humidity: {weather.relative_humidity_2m}%
            </Text>

            <Text style={styles.info}>
              Wind Speed: {weather.wind_speed_10m} km/h
            </Text>

            <Text style={styles.info}>
              Precipitation: {weather.precipitation} mm
            </Text>

            <Button
              mode="contained"
              onPress={fetchWeather}
              style={styles.button}
            >
              Refresh Weather
            </Button>
          </Card.Content>
        </Card>
      ) : null}

      <Button
        mode="text"
        onPress={() => navigation.navigate('Home')}
      >
        Back to Home
      </Button>

      <Text style={styles.footer}>
        Weather data provided by Open-Meteo API.
      </Text>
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
    borderRadius: 16,
    padding: 12,
    marginBottom: 20,
  },
  temperature: {
    fontWeight: 'bold',
    marginVertical: 15,
  },
  info: {
    fontSize: 16,
    marginBottom: 12,
  },
  button: {
    marginTop: 20,
  },
  footer: {
    textAlign: 'center',
    color: '#777',
    marginTop: 15,
    marginBottom: 30,
  },
});
