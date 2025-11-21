import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';

const Signup = () => {
  return (  // ← Add this!
    <View style={styles.container}>
        <Text style={styles.Text}>Inscription</Text>
              <TextInput title="nom" style={styles.inputs} placeholder='nom'></TextInput>
              <TextInput title="prenom" style={styles.inputs} placeholder='prenom'></TextInput>
              <TextInput title="email" style={styles.inputs} placeholder='email'></TextInput>
              <TextInput title="password" style={styles.inputs} placeholder='password' secureTextEntry={true}></TextInput>
              <TextInput style={styles.inputs} placeholder='repeat password' secureTextEntry={true}></TextInput>
              <TouchableOpacity style={styles.Buttons}>
                <Text style={{color:'white', fontSize:18}}>S'inscrire</Text>
              </TouchableOpacity>
    </View>
  );  // ← And close it here!
}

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

export default Signup;