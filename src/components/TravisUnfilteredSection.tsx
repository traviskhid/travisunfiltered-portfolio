import React from 'react';
import { Linking, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import { SOCIAL_CHANNELS } from '../data/disciplines';
import { Breakpoints, Colors, FontFamilies, MaxContentWidth } from '../theme/tokens';
import { BrandPlaque } from './BrandPlaque';

export const TravisUnfilteredSection: React.FC = () => {
  const { width } = useWindowDimensions();
  const isSm = width >= Breakpoints.sm;
  const isLg = width >= Breakpoints.lg;

  return (
    <View style={[styles.section, isSm && styles.sectionSm]}>
      <View style={[styles.container, isSm && styles.containerSm]}>
        <View style={[styles.row, isLg && styles.rowLg]}>
          {/* Left Editorial Info */}
          <View style={[styles.leftCol, isLg && styles.leftColLg]}>
            <View style={styles.brandRow}>
              <BrandPlaque size="lg" surface="dark-transparent" />
            </View>

            <Text style={styles.tagline}>TALK · MEDIA · UNFILTERED</Text>
            <Text style={[styles.title, isSm && styles.titleSm]}>
              Entertainment &amp; Creative Studio
            </Text>

            <Text style={styles.description}>
              An entertainment blogging and creative production platform covering celebrity
              culture, music &amp; pop-culture commentary, campus lifestyle, candid street
              interviews, and commercial visual productions.
            </Text>

            <View style={[styles.featureGrid, isSm && styles.featureGridSm]}>
              <View style={[styles.featureItem, isSm && styles.featureHalf]}>
                <Text style={styles.featureTitle}>Entertainment &amp; Pop Culture</Text>
                <Text style={styles.featureDesc}>
                  Unfiltered celebrity commentary, trending entertainment stories, and
                  cultural takes.
                </Text>
              </View>

              <View style={[styles.featureItem, isSm && styles.featureHalf]}>
                <Text style={styles.featureTitle}>Street Interviews &amp; Reels</Text>
                <Text style={styles.featureDesc}>
                  Campus vox-pops, event coverage, and high-retention short-form
                  storytelling.
                </Text>
              </View>
            </View>
          </View>

          {/* Official Channel Directory */}
          <View style={[styles.rightCol, isLg && styles.rightColLg]}>
            <View style={styles.directoryBox}>
              <View style={styles.directoryHeader}>
                <Text style={styles.directoryEyebrow}>OFFICIAL CHANNELS</Text>
              </View>

              {SOCIAL_CHANNELS.map((channel, idx) => (
                <Pressable
                  key={channel.id}
                  onPress={() => Linking.openURL(channel.url)}
                  style={({ pressed }) => [
                    styles.channelRow,
                    idx > 0 && styles.channelRowBorder,
                    pressed && styles.channelRowPressed,
                  ]}
                >
                  <View style={styles.channelLeft}>
                    <View style={styles.channelIconBox}>
                      <FontAwesome6
                        name={channel.platform}
                        size={16}
                        color={Colors.white}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.channelTitle}>{channel.title}</Text>
                      <Text style={styles.channelHandle}>{channel.handle}</Text>
                    </View>
                  </View>
                  <FontAwesome6
                    name="arrow-up-right-from-square"
                    size={11}
                    color={Colors.slateLight}
                  />
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    backgroundColor: Colors.ink,
    borderBottomWidth: 1,
    borderBottomColor: Colors.darkHairline,
    paddingVertical: 68,
  },
  sectionSm: {
    paddingVertical: 92,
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
  row: {
    flexDirection: 'column',
    gap: 40,
  },
  rowLg: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 56,
  },
  leftCol: {
    gap: 14,
  },
  leftColLg: {
    flex: 7,
  },
  rightCol: {},
  rightColLg: {
    flex: 5,
  },
  brandRow: {
    marginBottom: 4,
  },
  tagline: {
    fontFamily: FontFamilies.monoSemiBold,
    fontSize: 11,
    letterSpacing: 1.5,
    color: Colors.crimson,
  },
  title: {
    fontFamily: FontFamilies.displayBold,
    fontSize: 28,
    color: Colors.white,
    letterSpacing: -0.6,
  },
  titleSm: {
    fontSize: 34,
  },
  description: {
    fontFamily: FontFamilies.sans,
    fontSize: 15.5,
    lineHeight: 25,
    color: Colors.slate400,
    maxWidth: 600,
  },
  featureGrid: {
    flexDirection: 'column',
    gap: 18,
    marginTop: 12,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: Colors.darkHairline,
  },
  featureGridSm: {
    flexDirection: 'row',
    gap: 28,
  },
  featureItem: {},
  featureHalf: {
    flex: 1,
  },
  featureTitle: {
    fontFamily: FontFamilies.displayBold,
    fontSize: 14.5,
    color: Colors.white,
  },
  featureDesc: {
    fontFamily: FontFamilies.sans,
    fontSize: 13,
    lineHeight: 20,
    color: Colors.slate400,
    marginTop: 5,
  },
  directoryBox: {
    borderRadius: 8,
    backgroundColor: Colors.obsidian,
    borderWidth: 1,
    borderColor: Colors.darkHairline,
    overflow: 'hidden',
  },
  directoryHeader: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.darkHairline,
  },
  directoryEyebrow: {
    fontFamily: FontFamilies.monoMedium,
    fontSize: 10.5,
    letterSpacing: 1.1,
    color: Colors.slate400,
  },
  channelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 16,
    gap: 12,
  },
  channelRowBorder: {
    borderTopWidth: 1,
    borderTopColor: Colors.darkHairline,
  },
  channelRowPressed: {
    backgroundColor: Colors.charcoal,
  },
  channelLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },
  channelIconBox: {
    width: 36,
    height: 36,
    borderRadius: 6,
    backgroundColor: Colors.charcoal,
    borderWidth: 1,
    borderColor: Colors.darkHairline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  channelTitle: {
    fontFamily: FontFamilies.sansSemiBold,
    fontSize: 14,
    color: Colors.white,
  },
  channelHandle: {
    fontFamily: FontFamilies.mono,
    fontSize: 12,
    color: Colors.slate400,
    marginTop: 2,
  },
});
