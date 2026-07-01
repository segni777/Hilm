import React, { Component } from 'react';
import { StyleSheet,TextInput,View, Text, Button, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';



export default function signInScreen({navigation}) {
  const [emailPhoneNumber, onChangeText] = React.useState('Phone number or Email');
  const [password, onApproval] = React.useState('Password');

  return (
    <View style = {{
      flex:1,
      paddingVertical: 20,
      alignSelf: 'center',
      backgroundColor: "#FFFFFF" }}>
      <StatusBar style="dark" />
      <TouchableOpacity style = {{marginTop: 45, marginHorizontal:20}}> 
        <Ionicons name="md-close" size ={30}>
        </Ionicons>
      </TouchableOpacity>
      <View style = {{marginTop:-40}}>
        <Text style = {{paddingTop:70, marginHorizontal:20, fontSize:20, fontWeight: 'bold'}}> Sign in to hilm</Text>
        <Text style = {{
          paddingTop:30,
          color: '#000000',
          fontWeight: 'bold',
          marginHorizontal:25

        }}>Phone Number or Email</Text>
        <TextInput
          style={{ marginHorizontal:25,padding: 10, marginTop: 6, height: 50, borderColor: 'gray', borderWidth: 1, borderRadius: 5 }}
          onChangeText={text => onChangeText(text)}
          value={emailPhoneNumber}/>
        <Text style = {{
          paddingTop:20,
          color: '#000000',
          fontWeight: 'bold',
          marginHorizontal:25
        }}>Password</Text>
        <TextInput
          style={{ marginHorizontal:25,padding: 10, marginTop: 6, height: 50, borderColor: 'gray', borderWidth: 1, borderRadius: 5}}
          onChangeText={text => onApproval(text)}
          value={password}/>
      </View>
      <TouchableOpacity >
        <Text style = {{marginHorizontal:25,color: '#0055FF', marginTop: 30 ,  fontSize: 14}}>Forgot Password</Text>
      </TouchableOpacity>
      <View style = {{marginTop:45, marginHorizontal:25}}>
        <View style = {styles.signInButton}>
          <TouchableOpacity onPress={() => navigation.navigate('homeScreen' ,{ screen: 'homeScreen' })}>
            <Text style = {{color: "#7D7D7D", fontWeight: 'bold' , marginHorizontal: 120, fontSize: 17}}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  signInButton: {
    paddingHorizontal: 15,
    paddingVertical: 18,
    borderRadius: 8,
    backgroundColor: "#BCBCBC",
    alignSelf: "flex-start",
    marginBottom: 6,
    minWidth: "100%",
    textAlign: "center",
    color: "white"
  },

});