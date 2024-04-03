import { StyleSheet, Text, View } from 'react-native';
import { globalStyles } from './src/styles/GlobalStyle';

export default function App() {
  return (
    <View className="flex-1 justify-center items-center bg-primary">
      <Text style={globalStyles.heading}>Open up App.js to start working on your app!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
