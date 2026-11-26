# CampusPulse
# 🎓 CampusPulse

### Your Campus. Your Events. One Pulse.

CampusPulse is a mobile application designed to help college students discover campus events, explore activities, register for events, and manage their registrations — all in one place.

Built using **React Native, Expo and Firebase**, CampusPulse aims to make campus life more connected, organized and engaging.

---

## ✨ Features

- **User Authentication:** Secure student registration and login using Firebase Authentication.
- **Home Screen:** A central dashboard for accessing the app's features.
- **Explore Events:** Discover campus events with search and category filters.
- **Event Details:** View detailed information about individual events.
- **Event Registration:** Register for events and save registrations to Cloud Firestore.
- **My Events:** View and manage your registered events.
- **Weather Updates:** Check weather information through the Open-Meteo API.
- **Modern UI:** A clean interface featuring a consistent purple-themed design.

---

## 📱 Application Screens

CampusPulse includes the following screens:

| Screen | Description |
|---|---|
| Login | Student login |
| Register | New student registration |
| Home | Main application dashboard |
| Explore Events | Browse and search events |
| Event Details | View event information |
| My Events | View registered events |
| Weather | Access weather information |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo SDK 58 | Development and app building |
| JavaScript | Application programming |
| Firebase Authentication | User authentication |
| Cloud Firestore | Database and event registrations |
| React Navigation | Screen navigation |
| React Native Paper | UI components |
| AsyncStorage | Authentication persistence |
| Open-Meteo API | Weather information |
| EAS Build | Android application builds |

---

## 📂 Project Structure

```text
CampusPulse/
│
├── assets/
│   ├── icon.png
│   ├── splash-icon.png
│   └── android-icon-*.png
│
├── src/
│   ├── firebase/
│   │   └── firebaseConfig.js
│   │
│   └── screens/
│       ├── EventDetailsScreen.js
│       ├── ExploreEventsScreen.js
│       ├── HomeScreen.js
│       ├── LoginScreen.js
│       ├── MyEventsScreen.js
│       ├── RegisterScreen.js
│       └── WeatherScreen.js
│
├── App.js
├── app.json
├── eas.json
├── index.js
├── package.json
└── README
