import { registerRootComponent } from 'expo';
import { StyleSheet, Text, View } from 'react-native';

function TsxTestScreen() {
  return (
    <View style={styles.container}>
      <Text style={[styles.paragraph, styles.small, styles.red]}>testando tsx.</Text>
      <Text style={[styles.paragraph, styles.medium, styles.yellow]}>testando tsx.</Text>
      <Text style={[styles.paragraph, styles.large, styles.green]}>testando tsx.</Text>
      <Text style={[styles.paragraph, styles.small, styles.purple]}>testando tsx.</Text>
      <Text style={[styles.paragraph, styles.medium, styles.red]}>testando tsx.</Text>
      <Text style={[styles.paragraph, styles.large, styles.yellow]}>testando tsx.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#12061c',
  },
  paragraph: {
    fontStyle: 'italic',
    marginBottom: 12,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
  small: {
    fontSize: 14,
  },
  medium: {
    fontSize: 22,
  },
  large: {
    fontSize: 32,
  },
  red: {
    color: '#ff3b30',
  },
  yellow: {
    color: '#ffd60a',
  },
  green: {
    color: '#34c759',
  },
  purple: {
    color: '#bf5af2',
  },
});

registerRootComponent(TsxTestScreen);
