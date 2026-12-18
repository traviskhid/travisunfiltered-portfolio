import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { ResizeMode, Video } from 'expo-av';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome6 } from '@expo/vector-icons';
import { Breakpoints, Colors, FontFamilies, MaxContentWidth } from '../theme/tokens';
import { HERO_CREDENTIALS } from '../data/disciplines';
import { SectionKey } from '../types/portfolio';

interface HeroSectionProps {
  onNavigate: (section: SectionKey) => void;
}

const HERO_VIDEO_SOURCE = require('../../assets/hero-reel.mp4');
const HERO_BG_IMAGE = require('../../assets/hero-bg.jpg');

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const { width, height } = useWindowDimensions();
  const isSm = width >= Breakpoints.sm;
  const isLg = width >= Breakpoints.lg;

  const videoRef = useRef<Video | null>(null);
  const [isPlayingVideo, setIsPlayingVideo] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 550,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const ensureAutoplay = async () => {
    if (!videoRef.current || !isPlayingVideo) return;
    try {
      await videoRef.current.setIsMutedAsync(true);
      await videoRef.current.playAsync();
    } catch {
      // Browser/OS may block autoplay only if unmuted; isMuted is true here
    }
  };

  const toggleVideoPlayback = async () => {
    if (!videoRef.current) return;
    try {
      if (isPlayingVideo) {
        await videoRef.current.pauseAsync();
        setIsPlayingVideo(false);
      } else {
        await videoRef.current.playAsync();
        setIsPlayingVideo(true);
      }
    } catch {
      setIsPlayingVideo((prev) => !prev);
    }
  };

  const minHeroHeight = Math.max(580, Math.round(height * 0.86));

  return (
    <View style={[styles.section, { minHeight: minHeroHeight }]}>
      {/* Background Layer: Full-bleed Hero Photo (100%) + Centered Feathered Video Layer (~64% symmetric across left & right) */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Image
          source={HERO_BG_IMAGE}
          style={styles.fullBgImage}
          resizeMode="cover"
        />

        {/* Video fills 100% of a centered ~64% band so ~60%+ of both left and right sides blend seamlessly */}
        <View style={styles.heroVideoLayer}>
          <Video
            ref={videoRef}
            source={HERO_VIDEO_SOURCE}
            resizeMode={ResizeMode.COVER}
            shouldPlay
            isLooping
            isMuted
            onLoad={ensureAutoplay}
            onReadyForDisplay={ensureAutoplay}
            style={styles.fullVideo}
            videoStyle={styles.fullVideoElement}
          />
          {/* Left feathered edge blend into hero photo */}
          <LinearGradient
            colors={['rgba(9, 9, 11, 0.94)', 'rgba(9, 9, 11, 0.38)', 'rgba(9, 9, 11, 0)']}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            locations={[0, 0.16, 0.36]}
            style={StyleSheet.absoluteFill}
          />
          {/* Right feathered edge blend into hero photo */}
          <LinearGradient
            colors={['rgba(9, 9, 11, 0)', 'rgba(9, 9, 11, 0.38)', 'rgba(9, 9, 11, 0.94)']}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            locations={[0.64, 0.84, 1]}
            style={StyleSheet.absoluteFill}
          />
        </View>

        {/* Refined Cinematic Editorial Scrim for crisp foreground typography */}
        <LinearGradient
          colors={[
            'rgba(9, 9, 11, 0.52)',
            'rgba(9, 9, 11, 0.56)',
            'rgba(9, 9, 11, 0.84)',
          ]}
          locations={[0, 0.55, 1]}
          style={StyleSheet.absoluteFill}
        />
      </View>

      {/* Foreground Content */}
      <Animated.View
        style={[
          styles.container,
          isSm && styles.containerSm,
          {
            opacity: fadeAnim,
            transform: [
              {
                translateY: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [14, 0],
                }),
              },
            ],
          },
        ]}
      >
        <View style={styles.contentWrap}>
          <View style={styles.availabilityLine}>
            <View style={styles.dot} />
            <Text style={styles.availabilityText}>
              Accra, Ghana · Available for Client Commissions
            </Text>
          </View>

          <Text
            style={[
              styles.headline,
              isSm && styles.headlineSm,
              isLg && styles.headlineLg,
            ]}
          >
            Angelo Nii Adjei Mensah
          </Text>

          <Text style={[styles.roleLine, isSm && styles.roleLineSm]}>
            Software Developer, Brand Designer &amp; Visual Creator
          </Text>

          <Text style={[styles.summary, isSm && styles.summarySm]}>
            Founder of <Text style={styles.summaryStrong}>TravisUnfiltered</Text>.
            Architecting reliable iOS, Android, and web software alongside distinct
            corporate brand identities, 4K mobile commercial production, and culture
            media.
          </Text>

          <View style={[styles.ctaRow, isSm && styles.ctaRowHorizontal]}>
            <Pressable
              onPress={() => onNavigate('work')}
              style={({ pressed }) => [
                styles.primaryCta,
                pressed && { backgroundColor: Colors.alabaster },
              ]}
            >
              <Text style={styles.primaryCtaText}>View Selected Works</Text>
              <FontAwesome6 name="arrow-down" size={11} color={Colors.ink} />
            </Pressable>

            <Pressable
              onPress={() => onNavigate('contact')}
              style={({ pressed }) => [
                styles.secondaryCta,
                pressed && { backgroundColor: 'rgba(255, 255, 255, 0.14)' },
              ]}
            >
              <Text style={styles.secondaryCtaText}>Book a Consultation</Text>
            </Pressable>
          </View>

          {/* Architectural Credential Strip */}
          <View style={styles.credentialStrip}>
            {HERO_CREDENTIALS.map((cred) => (
              <View
                key={cred.label}
                style={[styles.credCell, isSm && styles.credCellQuarter]}
              >
                <Text style={styles.credLabel}>{cred.label}</Text>
                <Text style={styles.credValue}>{cred.value}</Text>
              </View>
            ))}
          </View>
        </View>
      </Animated.View>

      {/* Quiet Playback Toggle */}
      <View style={[styles.reelControls, isSm && styles.reelControlsSm]}>
        <Pressable
          onPress={toggleVideoPlayback}
          style={({ pressed }) => [
            styles.reelToggleBtn,
            pressed && { backgroundColor: 'rgba(9, 9, 11, 0.85)' },
          ]}
          accessibilityLabel="Pause or play background video"
        >
          <FontAwesome6
            name={isPlayingVideo ? 'pause' : 'play'}
            size={10}
            color={Colors.white}
          />
          <Text style={styles.reelToggleText}>
            {isPlayingVideo ? 'Studio Reel Playing' : 'Reel Paused'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    backgroundColor: Colors.ink,
    borderBottomWidth: 1,
    borderBottomColor: Colors.darkHairline,
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  fullBgImage: {
    width: '100%',
    height: '100%',
  },
  heroVideoLayer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '16%',
    right: '16%',
    overflow: 'hidden',
  },
  fullVideo: {
    width: '100%',
    height: '100%',
  },
  fullVideoElement: {
    width: '100%',
    height: '100%',
  },
  container: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 80,
    zIndex: 10,
  },
  containerSm: {
    paddingHorizontal: 28,
    paddingTop: 84,
    paddingBottom: 92,
  },
  contentWrap: {
    maxWidth: 820,
  },
  availabilityLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 20,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.crimson,
  },
  availabilityText: {
    fontFamily: FontFamilies.monoMedium,
    fontSize: 11.5,
    color: Colors.slate300,
    letterSpacing: 0.3,
  },
  headline: {
    fontFamily: FontFamilies.displayExtraBold,
    fontSize: 36,
    lineHeight: 41,
    color: Colors.white,
    letterSpacing: -1.1,
  },
  headlineSm: {
    fontSize: 52,
    lineHeight: 56,
  },
  headlineLg: {
    fontSize: 60,
    lineHeight: 64,
  },
  roleLine: {
    fontFamily: FontFamilies.displaySemiBold,
    fontSize: 19,
    lineHeight: 26,
    color: Colors.slate300,
    marginTop: 10,
    letterSpacing: -0.3,
  },
  roleLineSm: {
    fontSize: 24,
    lineHeight: 32,
  },
  summary: {
    fontFamily: FontFamilies.sans,
    fontSize: 15.5,
    lineHeight: 25,
    color: Colors.slate300,
    marginTop: 20,
    maxWidth: 620,
  },
  summarySm: {
    fontSize: 17,
    lineHeight: 28,
  },
  summaryStrong: {
    fontFamily: FontFamilies.sansSemiBold,
    color: Colors.white,
  },
  ctaRow: {
    marginTop: 32,
    flexDirection: 'column',
    gap: 12,
  },
  ctaRowHorizontal: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  primaryCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 6,
    backgroundColor: Colors.white,
  },
  primaryCtaText: {
    fontFamily: FontFamilies.sansSemiBold,
    fontSize: 14.5,
    color: Colors.ink,
  },
  secondaryCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  secondaryCtaText: {
    fontFamily: FontFamilies.sansMedium,
    fontSize: 14.5,
    color: Colors.white,
  },
  credentialStrip: {
    marginTop: 52,
    paddingTop: 28,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.16)',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  credCell: {
    width: '46%',
  },
  credCellQuarter: {
    width: '22.5%',
  },
  credLabel: {
    fontFamily: FontFamilies.monoMedium,
    fontSize: 10.5,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    color: Colors.slate400,
  },
  credValue: {
    fontFamily: FontFamilies.sansSemiBold,
    fontSize: 14,
    color: Colors.white,
    marginTop: 5,
  },
  reelControls: {
    position: 'absolute',
    bottom: 18,
    right: 16,
    zIndex: 20,
  },
  reelControlsSm: {
    right: 28,
  },
  reelToggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 5,
    backgroundColor: 'rgba(9, 9, 11, 0.65)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  reelToggleText: {
    fontFamily: FontFamilies.monoMedium,
    fontSize: 11,
    color: Colors.white,
  },
});
