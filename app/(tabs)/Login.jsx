import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';


//rnfes
const Login = () => {
  const goToRegister = () => {
    router.push("/register")
  }
 const onlogInPress = () => {
  const body={
    name:name,
    pass:pass
  }

  login_api(body)
}
  

  const [name, setName]=useState("")
  const[Password,setPassword]=useState("")

  return (
    <ScrollView contentContainerStyle={styles.center} style={styles.screen}>
      <View style={styles.bag}></View>
      <TextInput onChangeText={(txt) =>setName(txt)} placeholder='Username' style={styles.log} />
      <TextInput onChangeText={(txt) =>setPassword(txt)} placeholder='Password' style={styles.log} />
      <TouchableOpacity style={styles.ball}>
        <Text style={styles.pen}>Login</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.row}>
        <Text>Dont have an acount? </Text>
        <span style={styles.kall}>Register here</span>
      </TouchableOpacity>
    </ScrollView>
  )
}

export default Login

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  center: {
    alignItems: "center"
  },
  bag: {
    height: 200,
    width: 200,
    borderWidth: 1,
    borderRadius: 100,
    margin: "10%"

  },
  log: {
    borderWidth: 1,
    width: "50%",
    height: "7%",
    borderRadius: 50,
    marginBottom: 30
  },
  ball: {
    borderWidth: 1,
    height: "15%",
    width: "40%",
    borderRadius: 30,
    alignSelf: 'center',
    backgroundColor: "#66e4b4ff"
  },
  pen: {
    textAlign: 'center',
    margin: 5,
    fontSize: 35,
  },
  row: {
    flexDirection: 'row'
  },

  kall: {
    color: "red"
  }





})

