import React from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { ENGAGEMENT_STEPS } from '../data/disciplines';
import { Breakpoints, Colors, FontFamilies, MaxContentWidth } from '../theme/tokens';
import { SectionKey } from '../types/portfolio';

interface AboutSectionProps {
  onNavigate: (section: SectionKey) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  const { width } = useWindowDimensions();
  const isSm = width >= Breakpoints.sm;
  const isLg = width >= Breakpoints.lg;

  return (
    <View style={[styles.section, isSm && styles.sectionSm]}>
      <View style={[styles.container, isSm && styles.containerSm]}>
        <View style={[styles.columns, isLg && styles.columnsLg]}>
          {/* Left Column: Executive Biography */}
          <View style={[styles.leftCol, isLg && styles.leftColLg]}>
            <Text style={styles.eyebrow}>PRACTICE &amp; CREDENTIALS</Text>
            <Text style={[styles.title, isSm && styles.titleSm]}>
              Engineering Rigor Meets Commercial Visual Storytelling.
            </Text>

            <Text style={[styles.paragraph, isSm && styles.paragraphLg]}>
              I am <Text style={styles.boldInk}>Angelo Nii Adjei Mensah</Text>, founder of{' '}
              <Text style={styles.boldInk}>TravisUnfiltered</Text>, a BSc Information
              Technology student at{' '}
              <Text style={styles.boldInk}>Central University (Miotso, Accra)</Text>,
              multi-platform software developer, brand designer, and entertainment media
              creator.
            </Text>

            <Text style={styles.paragraph}>
              Through <Text style={styles.boldInk}>TravisUnfiltered</Text>, I lead
              end-to-end digital delivery—combining typed application engineering,
              distinctive brand architecture, and high-retention visual storytelling so
              clients work with one accountable creative partner from brief to launch.
            </Text>

            <View style={[styles.highlightsRow, isSm && styles.highlightsRowSm]}>
              <View style={[styles.highlightCell, isSm && styles.highlightHalf]}>
                <Text style={styles.highlightEyebrow}>EDUCATION</Text>
                <Text style={styles.highlightTitle}>BSc Information Technology</Text>
                <Text style={styles.highlightSub}>
                  Central University — Miotso Campus, Accra
                </Text>
              </View>

              <View style={[styles.highlightCell, isSm && styles.highlightHalf]}>
                <Text style={styles.highlightEyebrow}>STUDIO</Text>
                <Text style={styles.highlightTitle}>TravisUnfiltered</Text>
                <Text style={styles.highlightSub}>
                  Software Engineering, Brand Identity &amp; Entertainment Media
                </Text>
              </View>
            </View>
          </View>

          {/* Right Column: Structured Editorial Ledger */}
          <View style={[styles.rightCol, isLg && styles.rightColLg]}>
            <View style={[styles.ledgerCard, isSm && styles.ledgerCardSm]}>
              <View style={styles.ledgerHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.ledgerTitle}>Engagement Process</Text>
                  <Text style={styles.ledgerSubtitle}>
                    Structured delivery from brief to handover
                  </Text>
                </View>
                <Text style={styles.remoteText}>ACCRA · REMOTE</Text>
              </View>

              <View style={styles.stepsList}>
                {ENGAGEMENT_STEPS.map((item, idx) => (
                  <View
                    key={item.step}
                    style={[styles.stepRow, idx > 0 && styles.stepRowDivider]}
                  >
                    <Text style={styles.stepNum}>0{item.step}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.stepTitle}>{item.title}</Text>
                      <Text style={styles.stepDesc}>{item.description}</Text>
                    </View>
                  </View>
                ))}
              </View>

              <View style={styles.ledgerFooter}>
                <View>
                  <Text style={styles.inquiriesBold}>Direct Inquiries</Text>
                  <Text style={styles.inquiriesSub}>Response within 24 hours</Text>
                </View>
                <Pressable
                  onPress={() => onNavigate('contact')}
                  style={({ pressed }) => [
                    styles.scheduleBtn,
                    pressed && { backgroundColor: Colors.charcoal },
                  ]}
                >
                  <Text style={styles.scheduleBtnText}>Schedule Brief →</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    backgroundColor: Colors.paper,
    borderBottomWidth: 1,
    borderBottomColor: Colors.hairline,
    paddingVertical: 64,
  },
  sectionSm: {
    paddingVertical: 88,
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
  columns: {
    flexDirection: 'column',
    gap: 40,
  },
  columnsLg: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 56,
  },
  leftCol: {
    gap: 18,
  },
  leftColLg: {
    flex: 7,
  },
  rightCol: {},
  rightColLg: {
    flex: 5,
  },
  eyebrow: {
    fontFamily: FontFamilies.monoMedium,
    fontSize: 11,
    letterSpacing: 1.4,
    color: Colors.slateMuted,
  },
  title: {
    fontFamily: FontFamilies.displayBold,
    fontSize: 28,
    lineHeight: 34,
    color: Colors.ink,
    letterSpacing: -0.6,
  },
  titleSm: {
    fontSize: 34,
    lineHeight: 41,
  },
  paragraph: {
    fontFamily: FontFamilies.sans,
    fontSize: 15,
    lineHeight: 25,
    color: Colors.slateMuted,
  },
  paragraphLg: {
    fontSize: 16.5,
    lineHeight: 27,
  },
  boldInk: {
    fontFamily: FontFamilies.sansSemiBold,
    color: Colors.ink,
  },
  highlightsRow: {
    flexDirection: 'column',
    gap: 16,
    paddingTop: 18,
    marginTop: 6,
    borderTopWidth: 1,
    borderTopColor: Colors.hairline,
  },
  highlightsRowSm: {
    flexDirection: 'row',
    gap: 28,
  },
  highlightCell: {},
  highlightHalf: {
    flex: 1,
  },
  highlightEyebrow: {
    fontFamily: FontFamilies.monoMedium,
    fontSize: 10.5,
    letterSpacing: 0.9,
    color: Colors.royal,
  },
  highlightTitle: {
    fontFamily: FontFamilies.displayBold,
    fontSize: 15,
    color: Colors.ink,
    marginTop: 5,
  },
  highlightSub: {
    fontFamily: FontFamilies.sans,
    fontSize: 12.5,
    color: Colors.slateMuted,
    marginTop: 4,
    lineHeight: 18,
  },
  ledgerCard: {
    borderRadius: 8,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.hairline,
    padding: 22,
  },
  ledgerCardSm: {
    padding: 28,
  },
  ledgerHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: Colors.hairline,
  },
  ledgerTitle: {
    fontFamily: FontFamilies.displayBold,
    fontSize: 17,
    color: Colors.ink,
  },
  ledgerSubtitle: {
    fontFamily: FontFamilies.sans,
    fontSize: 12.5,
    color: Colors.slateMuted,
    marginTop: 3,
  },
  remoteText: {
    fontFamily: FontFamilies.monoMedium,
    fontSize: 10.5,
    letterSpacing: 0.7,
    color: Colors.slateMuted,
    marginTop: 3,
  },
  stepsList: {},
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    paddingVertical: 16,
  },
  stepRowDivider: {
    borderTopWidth: 1,
    borderTopColor: Colors.hairline,
  },
  stepNum: {
    fontFamily: FontFamilies.monoSemiBold,
    fontSize: 12,
    color: Colors.royal,
    marginTop: 2,
  },
  stepTitle: {
    fontFamily: FontFamilies.displayBold,
    fontSize: 14,
    color: Colors.ink,
  },
  stepDesc: {
    fontFamily: FontFamilies.sans,
    fontSize: 12.5,
    lineHeight: 19,
    color: Colors.slateMuted,
    marginTop: 3,
  },
  ledgerFooter: {
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: Colors.hairline,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  inquiriesBold: {
    fontFamily: FontFamilies.sansSemiBold,
    fontSize: 12.5,
    color: Colors.ink,
  },
  inquiriesSub: {
    fontFamily: FontFamilies.sans,
    fontSize: 12,
    color: Colors.slateMuted,
  },
  scheduleBtn: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 6,
    backgroundColor: Colors.ink,
  },
  scheduleBtnText: {
    fontFamily: FontFamilies.sansMedium,
    fontSize: 12.5,
    color: Colors.white,
  },
});
