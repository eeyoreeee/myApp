import { View,Text,Button,TextInput,StyleSheet,TouchableOpacity } from "react-native";
export default function Auth ({handler}){
    return (
        <View style={styles.container }>
            <Text style={styles.header}>Authentification</Text>
            <TextInput style={styles.input} placeholder="login" />
            <TextInput style={styles.input} placeholder="Mot de Passe" secureTextEntry />
            <TouchableOpacity style={styles.button} onPress={()=>handler(true)}>
                <Text style={styles.label}>Se Connecter</Text>
            </TouchableOpacity>
        </View>
    );}

const styles = StyleSheet.create({
    container: {
        gap: 10,
    },
    header: {
        fontSize: 24,
    },
    input: {
        borderWidth: 1,
        width: 300,
    },
    button: {
        backgroundColor: '#28a745',
        padding: 10,
    },
    label: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: 'bold',
    },
});