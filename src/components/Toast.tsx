import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import { Colors, FontFamilies } from '../theme/tokens';
import { ToastState } from '../types/portfolio';

interface ToastProps {
  toast: ToastState;
}

export const Toast: React.FC<ToastProps> = ({ toast }) => {
  const translateY = useRef(new Animated.Value(80)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(translateY, {
        toValue: toast.visible ? 0 : 80,
        useNativeDriver: true,
        tension: 100,
        friction: 14,
      }),
      Animated.timing(opacity, {
        toValue: toast.visible ? 1 : 0,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start();
  }, [toast.visible, translateY, opacity]);

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.wrapper,
        {
          opacity,
          transform: [{ translateY }],
        },
      ]}
    >
      <View style={styles.card}>
        <View style={styles.iconBox}>
          <FontAwesome6 name="check" size={13} color={Colors.white} />
        </View>
        <View style={styles.textCol}>
          <Text style={styles.title}>{toast.title}</Text>
          <Text style={styles.message}>{toast.message}</Text>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    left: 20,
    alignItems: 'flex-end',
    zIndex: 70,
  },
  card: {
    width: '100%',
    maxWidth: 384,
    borderRadius: 12,
    backgroundColor: Colors.ink,
    borderWidth: 1,
    borderColor: Colors.slate800,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    shadowColor: Colors.ink,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  textCol: {
    flex: 1,
  },
  title: {
    fontFamily: FontFamilies.displayBold,
    fontSize: 14,
    color: Colors.white,
  },
  message: {
    fontFamily: FontFamilies.sans,
    fontSize: 12,
    lineHeight: 18,
    color: Colors.slate300,
    marginTop: 4,
  },
});
