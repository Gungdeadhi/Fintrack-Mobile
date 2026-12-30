import AppNavigator from "./src/navigation/AppNavigator";

export default function App(){
  return <AppNavigator />
}


// import { useEffect } from 'react';
// import { View, Text } from 'react-native';
// import apiClient from './src/services/apiClient';

// export default function App() {
//   useEffect(() => {
//     const testConnection = async () => {
//       try {
//         const response = await apiClient.get('/actuator/health');
//         console.log('API CLIENT SUCCESS:', response.data);
//       } catch (error) {
//         console.log('ERROR MESSAGE:', error.message);
//         console.log('ERROR CODE:', error.code);
//         console.log('ERROR CONFIG:', error.config?.baseURL);
//       }
//     };

//     testConnection();
//   }, []);

//   return (
//     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//       <Text>FinTrack Mobile</Text>
//     </View>
//   );
// }