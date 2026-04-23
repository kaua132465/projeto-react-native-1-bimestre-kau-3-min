import { Pressable, StyleSheet, Text, View } from 'react-native';

const items = [
  { key: 'home', label: 'Inicio' },
  { key: 'services', label: 'Servicos' },
  { key: 'team', label: 'Equipe' },
  { key: 'contact', label: 'Contato' },
];

export default function BottomNav({ activeScreen, onChange }) {
  return (
    <View style={styles.wrapper}>
      {items.map((item) => {
        const isActive = item.key === activeScreen;

        return (
          <Pressable
            key={item.key}
            onPress={() => onChange(item.key)}
            style={[styles.item, isActive && styles.itemActive]}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: '#1f0b2f',
    borderTopWidth: 1,
    borderTopColor: '#4d1a78',
  },
  item: {
    flex: 1,
    alignItems: 'center',
    borderRadius: 16,
    paddingVertical: 12,
    marginHorizontal: 4,
  },
  itemActive: {
    backgroundColor: '#b26cff',
  },
  label: {
    color: '#e3d2f3',
    fontSize: 12,
    fontWeight: '700',
  },
  labelActive: {
    color: '#220433',
  },
});
