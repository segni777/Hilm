import React, { useState, Component } from "react";
import { StyleSheet, Text, TouchableOpacity, View, TextInput } from "react-native";
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';


export default function signUpScreen({navigation}) {
    const [firstName, onFirstName] = React.useState('First Name');
    const [lastName, onLastName] = React.useState('Last Name');
    const [emailAddress, onEmailAddress] = React.useState('Email Address');
    const [password, onPassword] = React.useState('Minimum 8 Characters');

    return (
      <View style = {{
        flex:1,
        paddingVertical: 20,
        alignSelf: 'center',
        backgroundColor: "#FFFFFF" }}>
      <StatusBar style="dark" />
      <TouchableOpacity style = {{marginTop: 45, marginHorizontal:20}}> 
        <Ionicons name="md-close" size ={30}/>
      </TouchableOpacity>
        <View style = {{marginTop:-45}}>
          <Text style = {{paddingTop:70, marginHorizontal:25, fontSize:20, fontWeight: 'bold'}}>Create your account</Text>
          <Text style = {{
            paddingTop:30,
            color: '#000000',
            fontWeight: 'bold', 
            marginHorizontal:25
          }}>First Name</Text>
          <TextInput
            style={{ padding: 10, marginTop: 6, height: 50, borderColor: 'gray', borderWidth: 1, borderRadius: 5, marginHorizontal:25 }}
            onChangeText={text => onFirstName(text)}
            value={firstName}/>
          <Text style = {{
            paddingTop:20,
            color: '#000000',
            fontWeight: 'bold', 
            marginHorizontal: 25
          }}>Last Name</Text>
          <TextInput
            style={{ padding: 10, marginTop: 6, height: 50, borderColor: 'gray', borderWidth: 1, borderRadius: 5, marginHorizontal:25}}
            onChangeText={text => onLastName(text)}
            value={lastName}/>
          <Text style = {{
            paddingTop:20,
            color: '#000000',
            fontWeight: 'bold',
            marginHorizontal:25
          }}>Email</Text>
          <TextInput
            style={{ padding: 10, marginTop: 6, height: 50, borderColor: 'gray', borderWidth: 1, borderRadius: 5, marginHorizontal:25 }}
            onChangeText={text => onEmailAddress(text)}
            value={emailAddress}/>
          <Text style = {{
            paddingTop:20,
            color: '#000000',
            fontWeight: 'bold', 
            marginHorizontal: 25
          }}>Password</Text>
          <TextInput
            style={{ padding: 10, marginTop: 6, height: 50, borderColor: 'gray', borderWidth: 1, borderRadius: 5, marginHorizontal:25}}
            onChangeText={text => onPassword(text)}
            value={password}/>
        </View>
        <View style = {{marginTop:55, marginHorizontal:25}}>
          <View style = {styles.signInButton}>
            <TouchableOpacity onPress={() => navigation.navigate('textVerificationScreen' ,{ screen: 'textVerificationScreen' })}>
              <Text style = {{color: "#7D7D7D", fontWeight: 'bold' , marginHorizontal: 130, fontSize: 17}}>Next</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }
  
  const styles = StyleSheet.create({
  
    signInButton: {
      paddingHorizontal: 18,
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