import React, { useRef } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Breakpoints, Colors, FontFamilies, MaxContentWidth } from '../theme/tokens';
import { SectionKey } from '../types/portfolio';
import { BrandPlaque } from './BrandPlaque';

interface FooterProps {
  onNavigate: (section: SectionKey) => void;
  onUnlockVault: () => void;
}

const FOOTER_LINKS: { key: SectionKey; label: string }[] = [
  { key: 'expertise', label: 'Disciplines' },
  { key: 'work', label: 'Selected Works' },
  { key: 'about', label: 'Practice' },
  { key: 'travis-unfiltered', label: 'Studio' },
  { key: 'contact', label: 'Contact' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate, onUnlockVault }) => {
  const { width } = useWindowDimensions();
  const isMd = width >= Breakpoints.md;
  const isSm = width >= Breakpoints.sm;

  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSecretBadgePress = () => {
    tapCountRef.current += 1;
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
    tapTimerRef.current = setTimeout(() => {
      tapCountRef.current = 0;
    }, 1400);

    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0;
      onUnlockVault();
    }
  };

  return (
    <View style={styles.footer}>
      <View
        style={[
          styles.container,
          isSm && styles.containerSm,
          isMd && styles.containerMd,
        ]}
      >
        <View style={styles.brandRow}>
          <Pressable onPress={handleSecretBadgePress}>
            <BrandPlaque size="sm" surface="plaque" />
          </Pressable>
          <View style={styles.ownerCol}>
            <Text style={styles.ownerName}>Angelo Nii Adjei Mensah (Traviskhid)</Text>
            <Text style={styles.ownerSub}>
              Software Developer · Brand Designer · Visual Creator · Accra, Ghana
            </Text>
          </View>
        </View>

        <View style={styles.linksRow}>
          {FOOTER_LINKS.map((link) => (
            <Pressable
              key={link.key}
              onPress={() => onNavigate(link.key)}
              style={({ pressed }) => [pressed && { opacity: 0.6 }]}
            >
              <Text style={styles.linkText}>{link.label}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.copyright}>
          © 2026 TravisUnfiltered · Angelo Nii Adjei Mensah.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.hairline,
    paddingVertical: 38,
  },
  container: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: 16,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 20,
  },
  containerSm: {
    paddingHorizontal: 28,
  },
  containerMd: {
    flexDirection: 'row',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 14,
  },
  ownerCol: {
    flexShrink: 1,
  },
  ownerName: {
    fontFamily: FontFamilies.sansSemiBold,
    fontSize: 13,
    color: Colors.ink,
  },
  ownerSub: {
    fontFamily: FontFamilies.sans,
    fontSize: 12,
    color: Colors.slateMuted,
    marginTop: 2,
  },
  linksRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 18,
  },
  linkText: {
    fontFamily: FontFamilies.sansMedium,
    fontSize: 12.5,
    color: Colors.slateMuted,
  },
  copyright: {
    fontFamily: FontFamilies.sans,
    fontSize: 12,
    color: Colors.slateMuted,
    textAlign: 'center',
  },
});
