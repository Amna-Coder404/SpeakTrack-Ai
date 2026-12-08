# SpeakTrack AI 🎙️

**AI-Powered Speaking Practice & Pronunciation Improvement App**

SpeakTrack AI is a mobile application designed to help users improve their English-speaking skills, pronunciation, grammar, and communication confidence through AI-powered conversations and personalized feedback.

The app provides an interactive speaking environment where users can practice speaking, receive AI-generated responses, identify mistakes, and track their learning progress.

## ✨ Features

- **AI-Powered Conversations:** Practice English through interactive AI conversations.
- **Speech Recognition:** Convert spoken words into text for analysis.
- **Pronunciation Analysis:** Identify pronunciation mistakes and improve speaking accuracy.
- **Grammar Correction:** Detect grammatical mistakes and receive corrected sentences.
- **Personalized Feedback:** Get AI-generated explanations and suggestions for improvement.
- **Speaking Sessions:** Start, complete, and review individual speaking sessions.
- **Progress Tracking:** Monitor speaking activity, scores, and learning progress.
- **Performance Analytics:** View speaking statistics and improvement over time.
- **Difficulty Levels:** Choose a suitable learning level:
  - Beginner (A2)
  - Intermediate (B1)
  - Upper-Intermediate (B2)
  - Advanced (C1)

- **Session History:** Review previous speaking sessions and their results.



## 📱 App Screenshots

Explore the SpeakTrack AI application screens:

![SpeakTrack App Preview](assets/speaktrack-preview.png)


## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | React Native development framework |
| JavaScript | Application logic |
| Expo Router | File-based navigation |
| Clerk | Authentication and user management |
| Convex | Backend, database, queries and mutations |
| Google Gemini AI | AI-powered conversation and feedback |
| Expo Speech | Text-to-speech functionality |
| Speech Recognition | Speech-to-text functionality |
| React Native SVG | Data visualization and UI graphics |



## ⚙️ Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Expo CLI / EAS CLI
- Android Studio (for Android development)
- A Clerk account
- A Convex account
- A Google AI Studio API key

### 1. Clone the Repository

```bash
git clone https://github.com/Amna-Coder404/SpeakTrack-Ai.git
```

### 2. Navigate to the Project

```bash
cd SpeakTrack-Ai
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Configure your Clerk and Convex credentials using the environment variable names referenced in your application.

Keep your API credentials private. Never commit secret keys to GitHub.

### 5. Configure Convex

```bash
npx convex dev
```

Configure the required Convex environment variables, including your Gemini API key:

```bash
npx convex env set GEMINI_API_KEY YOUR_GEMINI_API_KEY
```

### 6. Start the Application

```bash
npx expo start
```

Use an Android development build to test native speech recognition and other native functionality.

## 📱 Android Build

SpeakTrack AI uses EAS Build to generate Android application builds.

Install EAS CLI:

```bash
npm install -g eas-cli
```

Log in to Expo:

```bash
eas login
```

Generate an installable Android APK:

```bash
eas build --platform android --profile preview
```

## 🔐 Security

- Authentication is handled through Clerk.
- Backend operations are managed through Convex.
- Gemini API credentials are stored as backend environment variables.
- Sensitive credentials should never be exposed in client-side code or committed to version control.

## 🎯 Project Goals

The main goal of SpeakTrack AI is to make English-speaking practice more accessible and interactive.

By combining speech recognition, AI-powered feedback, and progress tracking, the application helps learners identify weaknesses, practice consistently, and build confidence in everyday communication.

## 👩‍💻 Developer

**Amna Ashraf**

Mobile App Developer | React Native & Expo

- GitHub: [Amna-Coder404](https://github.com/Amna-Coder404)
- Project Repository: [SpeakTrack AI](https://github.com/Amna-Coder404/SpeakTrack-Ai)

---

⭐ If you find this project interesting, consider giving the repository a star!

**Built with ❤️ using React Native, Expo, Convex, Clerk, and Google Gemini AI.**