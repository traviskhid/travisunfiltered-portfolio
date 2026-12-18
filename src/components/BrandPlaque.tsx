import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Colors } from '../theme/tokens';

const LOGO_SOURCE = require('../../assets/travisunfiltered-logo.png');
const LOGO_ASPECT = 1024 / 682;

interface BrandPlaqueProps {
  size?: 'sm' | 'md' | 'lg';
  surface?: 'plaque' | 'dark-transparent';
}

export const BrandPlaque: React.FC<BrandPlaqueProps> = ({
  size = 'md',
  surface = 'plaque',
}) => {
  const height = size === 'lg' ? 62 : size === 'sm' ? 34 : 40;
  const width = Math.round(height * LOGO_ASPECT);

  return (
    <View
      style={[
        styles.base,
        surface === 'plaque' ? styles.plaque : styles.transparent,
        size === 'sm' && styles.plaqueSm,
        size === 'lg' && styles.plaqueLg,
      ]}
    >
      <Image
        source={LOGO_SOURCE}
        style={{ width, height }}
        resizeMode="contain"
        accessibilityLabel="TravisUnfiltered — Talk • Media • Unfiltered"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plaque: {
    backgroundColor: Colors.ink,
    borderWidth: 1,
    borderColor: Colors.darkHairline,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  plaqueSm: {
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  plaqueLg: {
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  transparent: {
    backgroundColor: 'transparent',
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
});
