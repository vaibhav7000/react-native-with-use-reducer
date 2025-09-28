/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView
} from 'react-native-safe-area-context';
import Navigation from "./Screens/Navigation"
import { ProductProvider, ShoppingCartProvider } from "./Store/Store";

function App() {

  return (
    <SafeAreaProvider style={{
      flex: 1,
      backgroundColor: 'red'
    }}>
      <ShoppingCartProvider>
        <ProductProvider>
          <Navigation />
        </ProductProvider>
        </ShoppingCartProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
