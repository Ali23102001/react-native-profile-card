# React Native ProfileCard App

A mobile application built with **React Native**, **Expo**, and **TypeScript** for the **ProfileCard Component** homework task.

## Features & Requirements

- **Component Name:** `ProfileCard` ([src/components/ProfileCard.tsx](src/components/ProfileCard.tsx))
- **TypeScript Types:** Strongly typed props using `ProfileCardProps` (`name: string`, `role: string`, `bio?: string`)
- **Props Usage:** Renders dynamic user profile data (avatar initials, name, role badge, and optional bio)
- **Styling:** Styled using React Native `StyleSheet` (card layout, shadows/elevation, badges, and responsive spacing)

## Project Structure

```text
ProfileCardApp/
├── App.tsx                        # Main screen displaying ProfileCard examples
├── src/
│   └── components/
│       └── ProfileCard.tsx        # Reusable typed ProfileCard component
├── package.json
└── tsconfig.json
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npx expo start
   ```
   *(If Expo Go cannot connect over local Wi-Fi, use tunnel mode: `npx expo start --tunnel ngrok`)*

3. **Run on a device or emulator:**
   - Scan the QR code with **Expo Go** (Android / iOS)
   - Press `a` to open on Android Emulator

---

## What is the difference between Expo and React Native CLI applications?

Both **Expo** and **React Native CLI** are used to build React Native mobile apps, but they differ in setup, native code access, and workflow:

| Aspect | Expo (Managed / Prebuild) | React Native CLI (Bare) |
| :--- | :--- | :--- |
| **Setup & Configuration** | Fast setup; no Android Studio or Xcode required to start developing. | Requires full native setup (Xcode on macOS for iOS, Android Studio & JDK for Android). |
| **Native Code Access** | Abstracts away `android/` and `ios/` folders by default; custom native modules can still be added via **Expo Prebuild / Config Plugins**. | Full direct access to `android/` (Java/Kotlin) and `ios/` (Objective-C/Swift) folders from day one. |
| **Testing & Preview** | Instant preview on physical devices using the **Expo Go** app and QR code. | Must compile and install the native app via Android Studio / Xcode or `npx react-native run-android` / `run-ios`. |
| **Built-in APIs & Libraries** | Comes with a rich SDK (`expo-camera`, `expo-location`, `expo-notifications`, etc.) that works out of the box. | Requires manually installing and linking third-party native libraries. |
| **Build & Deployment** | Cloud builds (**EAS Build**) and Over-The-Air (**OTA**) updates via **EAS Update**. | Local builds via Gradle/Xcode or custom CI/CD pipelines (e.g., Fastlane). |
| **App Size** | Slightly larger base binary due to included Expo runtime libraries (smaller when using custom dev builds). | Minimal base binary containing only the native dependencies you explicitly add. |

### Summary: When to choose which?
- **Choose Expo** for rapid prototyping, MVPs, most production apps, and when you want a streamlined developer experience without managing native build tooling manually.
- **Choose React Native CLI** when your app heavily relies on custom native modules/SDKs that are not supported by Expo config plugins, or when you need strict control over native build configurations and binary size from the start.
