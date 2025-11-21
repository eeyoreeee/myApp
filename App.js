import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View ,TextInput, TouchableOpacity} from 'react-native';
import Signup from './APItesting/Signup'; 
import Auth from './APItesting/Auth';
import { useEffect } from 'react';
import axios from 'axios';

export default function App() {
      useEffect(()=>{
      axios.get("10.69.143.21/GI2/API/inscription.php")
      .then(res=>{
        
      })})
  return (
    <View style={styles.container}>
  
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#edb5b5ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputs:{
    borderWidth:1,
    width:200, 
    height:40,
    margin:10,
    textAlign:'center'
  },
  Text:{
    fontSize:24,
    marginBottom:10,
    fontWeight:'bold',
  },
  Buttons:{
    backgroundColor:'#ddc3eaff',
    width:200,
    height:40,
    justifyContent:'center',
    alignItems:'center', 
    borderRadius:5
  }

});
