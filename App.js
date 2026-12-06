import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import MainScreen from './screens/MainScreen';
import AboutScreen from './screens/AboutScreen';

export default function App() {
  const [screen, setScreen] = useState('Main');
  const [menuOpen, setMenuOpen] = useState(false);

  function goTo(name) {
    setScreen(name);
    setMenuOpen(false);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Button title="Menu" onPress={() => setMenuOpen(!menuOpen)} />
        <Text style={styles.title}>{screen}</Text>
      </View>

      {menuOpen && (
        <View style={styles.drawer}>
          <Button title="Main" onPress={() => goTo('Main')} />
          <Button title="About" onPress={() => goTo('About')} />
          <Button title="Close" onPress={() => setMenuOpen(false)} />
        </View>
      )}

      {screen === 'Main' ? <MainScreen /> : <AboutScreen />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  drawer: {
    width: 180,
    padding: 12,
    backgroundColor: '#eee',
    borderRightWidth: 1,
  },
});
