import React, { useState } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import { Breakpoints, Colors, FontFamilies, MaxContentWidth } from '../theme/tokens';
import { SectionKey } from '../types/portfolio';
import { BrandPlaque } from './BrandPlaque';

interface NavbarProps {
  scrollProgress: Animated.AnimatedInterpolation<string | number>;
  onNavigate: (section: SectionKey) => void;
}

const NAV_LINKS: { key: SectionKey; label: string; mobileLabel?: string }[] = [
  { key: 'expertise', label: 'Disciplines' },
  { key: 'work', label: 'Selected Works', mobileLabel: 'Selected Works & Media' },
  { key: 'about', label: 'Practice', mobileLabel: 'Practice & Credentials' },
  { key: 'travis-unfiltered', label: 'Studio' },
  { key: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ scrollProgress, onNavigate }) => {
  const { width } = useWindowDimensions();
  const isSm = width >= Breakpoints.sm;
  const isMd = width >= Breakpoints.md;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkPress = (key: SectionKey) => {
    setMobileMenuOpen(false);
    onNavigate(key);
  };

  return (
    <View style={styles.wrapper}>
      {/* Precision Scroll Progress Line */}
      <View style={styles.progressTrack}>
        <Animated.View style={[styles.progressBar, { width: scrollProgress }]} />
      </View>

      <View style={[styles.container, isSm && styles.containerSm]}>
        <View style={[styles.innerRow, isSm && styles.innerRowTall]}>
          <Pressable
            onPress={() => handleLinkPress('home')}
            style={styles.brandGroup}
            accessibilityRole="button"
            accessibilityLabel="TravisUnfiltered Home"
          >
            <BrandPlaque size={isSm ? 'md' : 'sm'} surface="plaque" />
            {isSm && (
              <View style={styles.wordmarkMeta}>
                <Text style={styles.ownerName} numberOfLines={1}>
                  Angelo Nii Adjei Mensah
                </Text>
                <Text style={styles.ownerRole} numberOfLines={1}>
                  Accra · Software &amp; Brand Studio
                </Text>
              </View>
            )}
          </Pressable>

          {isMd && (
            <View style={styles.desktopNav}>
              {NAV_LINKS.map((link) => (
                <Pressable
                  key={link.key}
                  onPress={() => handleLinkPress(link.key)}
                  style={({ pressed }) => [styles.navItem, pressed && { opacity: 0.6 }]}
                >
                  <Text style={styles.navLinkText}>{link.label}</Text>
                </Pressable>
              ))}
            </View>
          )}

          <View style={styles.actionsRow}>
            {isSm && (
              <Pressable
                onPress={() => handleLinkPress('contact')}
                style={({ pressed }) => [
                  styles.ctaButton,
                  pressed && { backgroundColor: Colors.charcoal },
                ]}
              >
                <Text style={styles.ctaButtonText}>Book a Session</Text>
              </Pressable>
            )}

            {!isMd && (
              <Pressable
                onPress={() => setMobileMenuOpen((prev) => !prev)}
                style={({ pressed }) => [
                  styles.mobileMenuBtn,
                  pressed && { backgroundColor: Colors.alabaster },
                ]}
                accessibilityLabel="Toggle Menu"
              >
                <FontAwesome6
                  name={mobileMenuOpen ? 'xmark' : 'bars'}
                  size={15}
                  color={Colors.ink}
                />
              </Pressable>
            )}
          </View>
        </View>
      </View>

      {!isMd && mobileMenuOpen && (
        <View style={styles.mobileDrawer}>
          {NAV_LINKS.map((link) => (
            <Pressable
              key={link.key}
              onPress={() => handleLinkPress(link.key)}
              style={({ pressed }) => [
                styles.mobileLink,
                pressed && { backgroundColor: Colors.paper },
              ]}
            >
              <Text style={styles.mobileLinkText}>{link.mobileLabel || link.label}</Text>
            </Pressable>
          ))}
          <Pressable
            onPress={() => handleLinkPress('contact')}
            style={({ pressed }) => [
              styles.mobileCta,
              pressed && { backgroundColor: Colors.charcoal },
            ]}
          >
            <Text style={styles.mobileCtaText}>Book a Session</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.hairline,
    zIndex: 40,
  },
  progressTrack: {
    height: 2,
    width: '100%',
    backgroundColor: 'transparent',
  },
  progressBar: {
    height: 2,
    backgroundColor: Colors.ink,
  },
  container: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: 16,
  },
  containerSm: {
    paddingHorizontal: 28,
  },
  innerRow: {
    height: 62,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  innerRowTall: {
    height: 68,
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flexShrink: 1,
  },
  wordmarkMeta: {
    borderLeftWidth: 1,
    borderLeftColor: Colors.hairline,
    paddingLeft: 14,
    justifyContent: 'center',
  },
  ownerName: {
    fontFamily: FontFamilies.sansSemiBold,
    fontSize: 13,
    color: Colors.ink,
    letterSpacing: -0.2,
  },
  ownerRole: {
    fontFamily: FontFamilies.sans,
    fontSize: 11.5,
    color: Colors.slateMuted,
    marginTop: 1,
  },
  desktopNav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 26,
  },
  navItem: {
    paddingVertical: 6,
  },
  navLinkText: {
    fontFamily: FontFamilies.sansMedium,
    fontSize: 13.5,
    color: Colors.slateMuted,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  ctaButton: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 6,
    backgroundColor: Colors.ink,
  },
  ctaButtonText: {
    fontFamily: FontFamilies.sansMedium,
    fontSize: 13,
    color: Colors.white,
  },
  mobileMenuBtn: {
    width: 36,
    height: 36,
    borderRadius: 6,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.hairline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileDrawer: {
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.hairline,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 18,
    gap: 2,
  },
  mobileLink: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 6,
  },
  mobileLinkText: {
    fontFamily: FontFamilies.sansMedium,
    fontSize: 14,
    color: Colors.ink,
  },
  mobileCta: {
    marginTop: 8,
    paddingVertical: 12,
    borderRadius: 6,
    backgroundColor: Colors.ink,
    alignItems: 'center',
  },
  mobileCtaText: {
    fontFamily: FontFamilies.sansMedium,
    fontSize: 13.5,
    color: Colors.white,
  },
});
