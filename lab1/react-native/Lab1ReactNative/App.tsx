import { View, Text, Image, StyleSheet, Button , TextInput} from 'react-native';

export default function App() {

  return (

    <View style={styles.container}>

      <View style={styles.topBar}>

        <Text style={styles.title}>
          Example 1: React Native
        </Text>


      </View>

      <Image
        source={require('./assets/icon.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* First row of buttons */}
      <View style={styles.buttonRow}>
        <Button title="BUTTON" onPress={() => { }} color="#6750A4" />
        <Button title="BUTTON" onPress={() => { }} color="#6750A4" />
      </View>

      {/* Second row of buttons */}
      <View style={styles.buttonRow}>
        <Button title="BUTTON" onPress={() => { }} color="#6750A4" />
        <Button title="BUTTON" onPress={() => { }} color="#6750A4" />
      </View>


{/* Email input row */}
<View style={styles.emailRow}>

  <Text style={styles.emailLabel}>
    Email
  </Text>

  <TextInput
    style={styles.emailInput}
    keyboardType="email-address"
    autoCapitalize="none"
  />

</View>

    </View>

  );
}
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },

  topBar: {
    width: '100%',
    height: 56,
    backgroundColor: '#287E73',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  // Image styling
  logo: {
    width: 130,
    height: 130,
    alignSelf: 'center',
    marginTop: 8,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginTop: 24,
    width: '100%',
  },

  emailRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginTop: 32,
  paddingLeft: 16,
  paddingRight: 64,
},

emailLabel: {
  width: 100,
  fontSize: 14,
  color: '#757575',
},

emailInput: {
  flex: 1,
  height: 40,
  borderBottomWidth: 1,
  borderBottomColor: '#D81B60',
  fontSize: 16,
  color: '#000000',
},

});