# Focus Time

Focus Time is a mobile productivity app built with React Native and Expo to strengthen my mobile app development skills. It gives me hands-on experience with navigation, state management, React Context, hooks, and dynamic styling.

The app helps users organize tasks and stay focused through timed work and study sessions.

## Key Features

- **Task Management** — Create tasks and revisit previously saved task names.
- **Focus Timer** — Choose a 10, 15, or 20 minute session and control the countdown.
- **Theme Switching** — Switch between light and dark modes.
- **Tab Navigation** — Navigate between Home, History, and Settings.
- **Toast Notifications** — Receive feedback for empty task inputs and completed focus sessions.

## Project Benefits

For users, the app provides a simple way to structure focused work and study sessions.

For me as a developer, it provides practical experience building mobile interfaces, sharing state across screens, managing navigation, and handling user interactions.

## Tech Stack

- React Native
- React
- Expo
- Expo Router
- React Context
- React Native Paper
- React Native Toast Message

## Getting Started

Clone the repository and install dependencies.

```bash
git clone https://github.com/abrsh-builds/myFirstApp.git
cd myFirstApp
npm install
```

Start Expo.

```bash
npm start
```

Run a native build with the appropriate platform tools installed.

```bash
npm run android
```

For iOS on macOS with Xcode installed.

```bash
npm run ios
```

## Project Structure

```text
src/
  app/(tabs)/
    _layout.js        Navigation and providers
    index.js          Home screen
    FocusTime.js      Focus timer
    history.js        History screen
    settings.js       Settings and theme switch
  contexts/
    TasksContext,.js  Shared task state
    colorContext.js   Theme state
  utils/
    colors.js         Theme palettes
```
