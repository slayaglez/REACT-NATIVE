import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router/js-tabs';

// Pestañas de la práctica 34: alta de productos y consulta con filtros
export default function LayoutP34() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Alta',
          tabBarIcon: ({ color, size }) => <Ionicons name="add-circle-outline" color={color as string} size={size} />,
        }}
      />
      <Tabs.Screen
        name="lista"
        options={{
          title: 'Consulta',
          tabBarIcon: ({ color, size }) => <Ionicons name="search-outline" color={color as string} size={size} />,
        }}
      />
    </Tabs>
  );
}
