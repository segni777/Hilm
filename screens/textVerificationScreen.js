import {StyleSheet, Platform,Animated, Image, SafeAreaView, Text, View} from 'react-native';
import React, {useState} from 'react';
import { StatusBar } from 'expo-status-bar';

import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';

const CELL_SIZE = 55;
const CELL_BORDER_RADIUS = 8;
const DEFAULT_CELL_BG_COLOR = '#FFFFFF';
const NOT_EMPTY_CELL_BG_COLOR = '#3557b7';
const ACTIVE_CELL_BG_COLOR = '#FFFFFF';

const {Value, Text: AnimatedText} = Animated;

const CELL_COUNT = 4;



const animationsColor = [...new Array(CELL_COUNT)].map(() => new Value(0));
const animationsScale = [...new Array(CELL_COUNT)].map(() => new Value(1));
const animateCell = ({hasValue, index, isFocused}) => {
  Animated.parallel([
    Animated.timing(animationsColor[index], {
      useNativeDriver: false,
      toValue: isFocused ? 1 : 0,
      duration: 250,
    }),
    Animated.spring(animationsScale[index], {
      useNativeDriver: false,
      toValue: hasValue ? 0 : 1,
      duration: hasValue ? 300 : 250,
    }),
  ]).start();
};

const textVerificationScreen = () => {
  const [value, setValue] = useState('');
  const ref = useBlurOnFulfill({value, cellCount: CELL_COUNT});
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });

  const renderCell = ({index, symbol, isFocused}) => {
    const hasValue = Boolean(symbol);
    const animatedCellStyle = {
      backgroundColor: hasValue
        ? animationsScale[index].interpolate({
            inputRange: [0, 1],
            outputRange: [NOT_EMPTY_CELL_BG_COLOR, ACTIVE_CELL_BG_COLOR],
          })
        : animationsColor[index].interpolate({
            inputRange: [0, 1],
            outputRange: [DEFAULT_CELL_BG_COLOR, ACTIVE_CELL_BG_COLOR],
          }),
      borderRadius: animationsScale[index].interpolate({
        inputRange: [0, 1],
        outputRange: [CELL_SIZE, CELL_BORDER_RADIUS],
      }),
      transform: [
        {
          scale: animationsScale[index].interpolate({
            inputRange: [0, 1],
            outputRange: [0.2, 1],
          }),
        },
      ],
    };

    // Run animation on next event loop tik
    // Because we need first return new style prop and then animate this value
    setTimeout(() => {
      animateCell({hasValue, index, isFocused});
    }, 0);

    return (
      <AnimatedText
        key={index}
        style={[styles.cell, animatedCellStyle]}
        onLayout={getCellOnLayoutHandler(index)}>
        {symbol || (isFocused ? <Cursor /> : null)}
      </AnimatedText>
    );
  };

  return (
    
    <SafeAreaView style = {{backgroundColor:"#FFFFFF"}} >
      <StatusBar style="dark" />
      <View  style={styles.root}>
        <Text style={styles.subTitle}>
          Please enter the verification code{'\n'}
          we sent to your email address
        </Text>

        <CodeField
          ref={ref}
          {...props}
          value={value}
          onChangeText={setValue}
          cellCount={CELL_COUNT}
          rootStyle={styles.codeFiledRoot}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          renderCell={renderCell}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  codeFiledRoot: {
      height: CELL_SIZE,
      marginTop: 100,
      paddingHorizontal: 5,
      justifyContent: 'center',
  },
  cell: {
      marginHorizontal: 8,
      height: CELL_SIZE,
      width: CELL_SIZE,
      lineHeight: CELL_SIZE - 5,
      fontSize: 30,
      textAlign: 'center',
      borderRadius: CELL_BORDER_RADIUS,
      color: '#3759b8',
      backgroundColor: '#FFFFFF',

      // IOS
      shadowColor: '#000',
      shadowOffset: {
          width: 0,
          height: 1,
      },
      shadowOpacity: 0.09,
      shadowRadius: 2,

      // Android
      elevation: 3,
  },

  // =======================

  root: {
      minHeight: 800,
      padding: 20,
      marginTop:60
  },
  title: {
      paddingTop: 50,
      color: '#000',
      fontSize: 25,
      fontWeight: '700',
      textAlign: 'center',
      paddingBottom: 40,
  },
  icon: {
      width: 217 / 2.4,
      height: 158 / 2.4,
      marginLeft: 'auto',
      marginRight: 'auto',
  },
  subTitle: {
      paddingTop: 30,
      color: '#000',
      textAlign: 'center',
      fontSize: 20
  },
  nextButton: {
      marginTop: 5,
      borderRadius: 12,
      height: 60,
      backgroundColor: '#3557b7',
      justifyContent: 'center',
      minWidth: 300,
      marginBottom: 100,
  },
  nextButtonText: {
      textAlign: 'center',
      fontSize: 20,
      color: '#fff',
      fontWeight: '700',
  },
});


export default textVerificationScreen;
