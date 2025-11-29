// components/FloatingInput.js
import React, { useState, useEffect } from "react";
import { TextInput, Animated, StyleSheet, View } from "react-native";
import { moderateScale, verticalScale } from "react-native-size-matters";

const FloatingInput = ({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = "default",
  style,
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const animatedValue = new Animated.Value(value ? 1 : 0);

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isFocused || value ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isFocused, value]);

  const labelStyle = {
    position: "absolute",
    left: moderateScale(16),
    top: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [verticalScale(18), verticalScale(6)],
    }),
    fontSize: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [moderateScale(16), moderateScale(12)],
    }),
    color: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: ["#94a3b8", "#3b82f6"],
    }),
    fontWeight: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: ["400", "600"],
    }),
    backgroundColor: "transparent",
    zIndex: 1,
    paddingHorizontal: moderateScale(4),
  };

  return (
    <View style={[styles.container, style]}>
      <Animated.Text style={labelStyle}>{label}</Animated.Text>
      <TextInput
        style={[
          styles.input,
          (isFocused || value) && styles.inputFocused,
        ]}
        value={value}
        onChangeText={onChangeText}
        // placeholder={isFocused || value ? "" : placeholder}
        placeholderTextColor="#aaa"
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        autoCapitalize="none"
        autoCorrect={false}
        {...rest}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: verticalScale(24),
  },
  input: {
    height: verticalScale(58),
    backgroundColor: "rgba(248, 250, 255, 0.9)",
    borderRadius: moderateScale(16),
    paddingHorizontal: moderateScale(16),
    paddingTop: verticalScale(20),
    fontSize: moderateScale(16),
    color: "#1e293b",
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  inputFocused: {
    borderColor: "#3b82f6",
    backgroundColor: "#ffffff",
    shadowColor: "#3b82f6",
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 12,
  },
});

export default FloatingInput;