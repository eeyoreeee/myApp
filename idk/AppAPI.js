import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import { TextInput } from 'react-native';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';

export default function App() {
/*const [nbr1,setNbr1]=useState(0)
const [nbr2,setNbr2]=useState(0)
const [somme,setSomme]=useState(0)4

const calculersSomme=()=>{
setSomme(parseFloat(nbr1)+parseFloat(nbr2))
}*/
const [titre,setTitre]=useState("-")
const [niveau,setNiveau]=useState("-")
const [duree,setDuree]=useState("-")
useEffect(()=>{
axios.get("https://www.chiny.me/api/cours.php")
.then(res=>{
  setTitre(res.data.titre)
  setNiveau(res.data.niveau)
  setDuree(res.data.duree)
})
  setTitre("chargement en cours ....")
  setNiveau("chargement en cours ....")
  setDuree("chargement en cours ....")

},[] )
  return (
   /* <View style={styles.container}>
      <TextInput placeholder=" Nombre 1 :" keyboardType="numeric" style={{borderWidth:4,width:100}} onChangeText={setNbr1} />
      <Text>+</Text>
      <TextInput placeholder=" Nombre 2 :" keyboardType="numeric" style={{borderWidth:4,width:100}} onChangeText={setNbr2} />
      <Button title=" Addition " onPress={calculersSomme} />
      <TextInput placeholder=" Resultat : " value={somme.toString()} style={{borderWidth:4,width:100}}  />
      <StatusBar style="auto" />
    </View>*/
    <View style={styles.container}>
<Text>Titre du cours </Text>
<Text style ={{fontWeight:"bold",marginBottom:20}}>  {titre}  </Text>
<Text> Niveau estimé </Text>
<Text style ={{fontWeight:"bold",marginBottom:20}}>  {niveau}  </Text>
<Text>Durée du cours </Text>
<Text style ={{fontWeight:"bold",marginBottom:20}}>  {duree}  </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap:10 ,
    backgroundColor: '#76bd73ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
