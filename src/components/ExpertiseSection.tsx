import React from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { DISCIPLINES } from '../data/disciplines';
import { Breakpoints, Colors, FontFamilies, MaxContentWidth } from '../theme/tokens';

export const ExpertiseSection: React.FC = () => {
  const { width } = useWindowDimensions();
  const isMd = width >= Breakpoints.md;
  const isSm = width >= Breakpoints.sm;

  return (
    <View style={[styles.section, isSm && styles.sectionSm]}>
      <View style={[styles.container, isSm && styles.containerSm]}>
        <View style={[styles.headerRow, isMd && styles.headerRowMd]}>
          <View style={styles.headerLeft}>
            <Text style={styles.eyebrow}>CAPABILITIES</Text>
            <Text style={[styles.title, isSm && styles.titleSm]}>
              Four Integrated Disciplines
            </Text>
          </View>
          <Text style={[styles.subtitle, isMd && styles.subtitleMd]}>
            Bridging software engineering, corporate visual identity, and commercial
            media production so clients work with one accountable partner from concept to
            launch.
          </Text>
        </View>

        <View style={[styles.matrix, isMd && styles.matrixTwoCol]}>
          {DISCIPLINES.map((item, idx) => (
            <View
              key={item.code}
              style={[
                styles.cell,
                isSm && styles.cellSm,
                isMd && styles.cellHalf,
                isMd && idx % 2 === 0 && styles.cellRightBorder,
                isMd && idx < 2 && styles.cellBottomBorder,
                !isMd && idx < DISCIPLINES.length - 1 && styles.cellBottomBorder,
              ]}
            >
              <View>
                <Text style={styles.codeLabel}>{item.code}</Text>
                <Text style={[styles.cardTitle, isSm && styles.cardTitleSm]}>
                  {item.title}
                </Text>
                <Text style={styles.cardDesc}>{item.description}</Text>

                <View style={styles.bulletList}>
                  {item.bullets.map((b) => (
                    <View key={b} style={styles.bulletRow}>
                      <Text style={styles.dash}>—</Text>
                      <Text style={styles.bulletText}>{b}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <View style={styles.stackFooter}>
                <Text style={styles.stackLine}>{item.tags.join('  ·  ')}</Text>
              </View>
            </View>
          ))}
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
  headerRow: {
    flexDirection: 'column',
    gap: 16,
    marginBottom: 40,
  },
  headerRowMd: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 40,
  },
  headerLeft: {
    flex: 1,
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
    color: Colors.ink,
    marginTop: 8,
    letterSpacing: -0.6,
  },
  titleSm: {
    fontSize: 34,
  },
  subtitle: {
    fontFamily: FontFamilies.sans,
    fontSize: 15,
    lineHeight: 23,
    color: Colors.slateMuted,
  },
  subtitleMd: {
    flex: 1,
    maxWidth: 460,
  },
  matrix: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.hairline,
    borderRadius: 8,
    overflow: 'hidden',
    flexDirection: 'column',
  },
  matrixTwoCol: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    padding: 24,
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
  },
  cellSm: {
    padding: 32,
  },
  cellHalf: {
    width: '50%',
  },
  cellRightBorder: {
    borderRightWidth: 1,
    borderRightColor: Colors.hairline,
  },
  cellBottomBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.hairline,
  },
  codeLabel: {
    fontFamily: FontFamilies.monoMedium,
    fontSize: 11,
    color: Colors.royal,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  cardTitle: {
    fontFamily: FontFamilies.displayBold,
    fontSize: 20,
    color: Colors.ink,
    letterSpacing: -0.3,
  },
  cardTitleSm: {
    fontSize: 21,
  },
  cardDesc: {
    fontFamily: FontFamilies.sans,
    fontSize: 14,
    lineHeight: 22,
    color: Colors.slateMuted,
    marginTop: 10,
  },
  bulletList: {
    marginTop: 20,
    gap: 8,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  dash: {
    fontFamily: FontFamilies.mono,
    fontSize: 13,
    color: Colors.slateLight,
    lineHeight: 20,
  },
  bulletText: {
    fontFamily: FontFamilies.sans,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.ink,
    flex: 1,
  },
  stackFooter: {
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.hairline,
  },
  stackLine: {
    fontFamily: FontFamilies.mono,
    fontSize: 11.5,
    lineHeight: 18,
    color: Colors.slateMuted,
  },
});
