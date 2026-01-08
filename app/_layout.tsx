import { Stack } from 'expo-router';
import { Text, TouchableOpacity } from 'react-native';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#FFFFFF',
        },
        headerShadowVisible: false,
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontSize: 18,
          fontWeight: '600',
          color: '#1C1E22',
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Edit Subscription',
          headerRight: () => (
            <TouchableOpacity
              onPress={() => {
                console.log('Save pressed');
              }}
            >
              <Text
                style={{
                  color: '#002FFF',
                  fontSize: 18,
                  fontWeight: '600',
                }}
              >
                Save
              </Text>
            </TouchableOpacity>
          ),
          
        }}
      />
    </Stack>
  );
}
