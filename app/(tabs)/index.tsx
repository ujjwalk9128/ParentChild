import { View,ImageBackground, Text, Button, TextInput, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { red } from 'react-native-reanimated/lib/typescript/Colors'
//import { TextInput } from 'react-native-gesture-handler'
import ButtonComp from "./ButtonComp"



const index = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');


  // login  handle credential
  const handlePress = () => {
    console.log("fcghvmbjjk");

  }
  const handleLogin = () => {
    console.log('Email:', email);
    console.log('Password:', password);
  }


  return (
    <>
   

      
      <View style={styles.container}>

      <ImageBackground source={{uri:'https://bkacontent.com/wp-content/uploads/2016/06/Depositphotos_31146757_l-2015-980x894.webp' }}
      style={styles.backgroundImage}
      imageStyle={{borderRadius:25}}
      resizeMode='cover'

      > 

        <View style={styles.InputContainer}>

      

          {/* Show the apponward logo with its naame in bottom left */}

          <View style={styles.companyName}>
            <Text style={styles.companyNameTitle} >apponward Technology</Text>

          </View>


            {/* Login text in page View section  */}
          <View style={{}}>
          <Text style={styles.loginTitle}>Login</Text>
          </View>

          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}

          />

          <TextInput
            style={styles.input}
            placeholder="password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />


           <TouchableOpacity style={[styles.button]}>
            <Text style={styles.buttonText}>Login</Text>


            </TouchableOpacity>


              <ButtonComp
          title={"SignUp"}
          onpress={handlePress}
          style={{ backgroundColor: "green" }}
          textStyle={{}}
        />


          <ButtonComp
          title={"FogetPassword"}
          onpress={handlePress}
          style={{ backgroundColor: "blue" }}
          textStyle={{ }}
        />

        
        </View>

     </ImageBackground>  
      </View>
      
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 20,
    paddingHorizontal: 20,
    backgroundColor: '',
    
  },
  loginTitle: {
    fontSize: 24,
    color: 'black',
    fontWeight: 'bold',
    textAlign: 'center',
    paddingBottom: 40,
    paddingTop:30,


  },
  input: {
    width: '100%',
    height: 40,
    borderColor: 'black',
    flexDirection: 'column',
    borderWidth: 1,
    borderRadius: 17,
    paddingHorizontal:15,
    marginBottom: 15,

  },
  button: {
    backgroundColor: 'red',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 15,
    borderColor: 'black',
    marginTop: 10,
    borderWidth:3,
    alignItems:'center',
    marginLeft:40,
    marginRight:45,
    
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    textAlign: 'center'
  },
  InputContainer: {
    flex:1,
    flexDirection:'column',
    //backgroundColor:'yellow',
    paddingLeft:20,
    paddingRight:15,
    borderWidth:2,
    borderRadius:25
  },
  companyName:{
    
    backgroundColor:'gray',
    borderRadius:15,
    marginTop:12,
    alignItems:'center',
    padding:6
  },
  companyNameTitle:{
    color:'white',
    fontSize:15
  },
  backgroundImage:{
    
  }

});

export default index

