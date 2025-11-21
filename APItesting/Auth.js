import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
const Auth =() =>{
    return(
        <View style={styles.container}>
        <Text style={styles.Text}>Log in</Text>
              <TextInput title="Email" style={styles.inputs} placeholder='Email'></TextInput>
            <TextInput title="Password" style={styles.inputs} placeholder='Password' secureTextEntry={true}></TextInput>
                <TouchableOpacity style={styles.Buttons}>
                <Text style={{color:'white', fontSize:18}}>Log in</Text>
              </TouchableOpacity>
        </View>
    )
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
export default Auth;