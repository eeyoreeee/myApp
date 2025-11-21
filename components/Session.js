import { Text, View, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function Session({handler}) {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTorS3m6jPjjt6PgN88eeSP5kTfz8h9Imvc1Q&s",
        }}width={300 } height={300} style={styles.monImage}/>

      <Text style={styles.monTexte}>{new Date().getHours()< 17 ?"Bonjour":"Bonsoir"} à tous 👋</Text>

      <TouchableOpacity style={styles.button} onPress={() => handler(false) }>
        <Text style={styles.label}>Se déconnecter</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  monImage: {
    width: 120,
    height: 120,
    borderRadius: 150,
    marginBottom: 15,
  },
  mnText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 20,
    fontWeight: '600',
    marginBottom: 20,
    color: '#333',
  },
  button: {
    marginTop: 30,
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  label: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
});