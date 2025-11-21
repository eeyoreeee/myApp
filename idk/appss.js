import { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import Buttons from './components/Buttons';
import Session from './components/Session';
import Auth from './components/Auth';

export default function App() {
  const [auth, setAuth] = useState(false);
  const authHandler = (arg) => {
    setAuth(arg);
  };

  return (
    <View style={styles.container}>
      {auth==true ?< Session handler={authHandler}/>: (
        <Auth handler={authHandler} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    fontSize: 18,
    marginVertical: 10,
    color: '#333',
  },
});
