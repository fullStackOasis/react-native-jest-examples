/**
 * Simple React Native App with Jest Testing
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { useState } from 'react';
import {
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export const colors = [
  'white',
  'yellow',
  'lightsalmon',
  'pink',
  'chartreuse',
  'lightblue',
  'violet',
  'darkviolet',
];

function App() {
  const [colorIndex, setColorIndex] = useState<number>(-1);
  const isDarkMode = useColorScheme() === 'dark';
  const findNextColor = () => {
    return colorIndex + 1 > colors.length - 1 ? 0 : colorIndex + 1;
  };
  if (colorIndex < 0) {
    setColorIndex(findNextColor());
    return null;
  }
  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent
        appColor={colors[colorIndex]}
        onPress={() => setColorIndex(findNextColor())}
      />
    </SafeAreaProvider>
  );
}

export interface AppContentProps {
  appColor: string;
  onPress: () => void;
}
function AppContent(Props: AppContentProps) {
  const { appColor, onPress } = Props;
  const style = ocean;
  return (
    <View style={style.container}>
      <Text style={[style.text, { color: appColor }]}>Hello World!</Text>
      <Pressable onPress={onPress}>
        <Text style={style.button}>toggle style</Text>
      </Pressable>
    </View>
  );
}

export const ocean = StyleSheet.create({
  container: {
    flex: 1,
    padding: 48,
    backgroundColor: '#064273',
    borderWidth: 24,
    borderRadius: 0,
    borderColor: '#76b6c4',
  },
  text: {
    color: '#def3f6',
    textAlign: 'center',
    fontSize: 30,
    fontWeight: 'bold',
    alignItems: 'center',
    padding: 48,
    marginTop: 'auto',
    marginBottom: 'auto',
  },
  button: {
    color: 'black',
    backgroundColor: '#76b6c4',
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'regular',
    padding: 14,
    borderWidth: 2,
    borderRadius: 20,
    borderColor: 'white',
  },
});

export default App;
