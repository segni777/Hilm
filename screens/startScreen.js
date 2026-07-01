import React, {Component} from 'react';
import { StyleSheet, Button, View, SafeAreaView, Text, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function startScreen({navigation}) {
  return (
    <View style = {styles.container}>
      <StatusBar style="light" />
      <Text style ={styles.headline}>
        hilm
      </Text>
      <Text style = {styles.subText}>
      </Text>
      <View style = {{marginTop:190}}>
        <View style = {styles.signUpButton}>
          <Button 
            title = 'Sign Up'
            onPress={() => navigation.navigate('signUpScreen' ,{ screen: 'signUpScreen' })}>
          </Button>
        </View>
        <Button 
          title = 'Log In' 
          color = '#FFFFFF'
          onPress={() => navigation.navigate('signInScreen' ,{ screen: 'signInScreen' })}>
        </Button>
      </View> 
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    padding: 0,
    backgroundColor: '#0050F0',
 
  },
  headline: {
    marginTop: 330,
    fontSize: 45,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
  },
  subText: {
    marginTop: -50,
    padding: 70,
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',

  },
  signUpButton: {
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    alignSelf: "flex-start",
    marginHorizontal: "1%",
    marginBottom: 6,
    minWidth: "30%",
    textAlign: "center",
    color: "white",
  },
});