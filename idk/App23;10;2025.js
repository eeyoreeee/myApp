import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import { TextInput } from 'react-native';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import{toString} from 'react-native';

export default function App() {
const [date,setDate]=useState ([])
const donnerDate=()=>{
const d=new Date()
setDate([...date,d.toString()])
}
const handleInit=()=>{
  setDate([])
}
  return (
    <View style={styles.container}>//
      <View style={{flexDirection:"row" , gap:10}}>
      <Button title=" DATE : " onPress={donnerDate} />
      <Button title=" Renisialiser : " onPress={handleInit} />
      </View>
      {date.map((arg,i)=><Text key={i}>{i+1} {arg}</Text>)}
    </View>
  
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap:10 ,
    backgroundColor: '#f1f370f5',
    alignItems: 'center',
    justifyContent: 'center',
  },
});