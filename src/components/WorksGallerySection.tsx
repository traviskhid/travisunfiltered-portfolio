import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import { FILTER_TABS } from '../data/defaultProjects';
import { Breakpoints, Colors, FontFamilies, MaxContentWidth } from '../theme/tokens';
import { FilterOption, PortfolioWork } from '../types/portfolio';
import { ResponsiveMediaBox } from './ResponsiveMediaBox';

interface WorksGallerySectionProps {
  projects: PortfolioWork[];
  activeFilter: FilterOption;
  onFilterChange: (filter: FilterOption) => void;
  onSelectProject: (project: PortfolioWork) => void;
}

const FALLBACK_IMAGE = 'https://placehold.co/800x450/F4F4F5/09090B?text=TravisUnfiltered';

export const WorksGallerySection: React.FC<WorksGallerySectionProps> = ({
  projects,
  activeFilter,
  onFilterChange,
  onSelectProject,
}) => {
  const { width, height } = useWindowDimensions();
  const isSm = width >= Breakpoints.sm;
  const isMd = width >= Breakpoints.md;
  const isLg = width >= Breakpoints.lg;
  const mediaMaxHeight = Math.max(180, Math.round(height * 0.5));

  const [tabLayouts, setTabLayouts] = useState<Record<string, { x: number; width: number }>>({});
  const indicatorX = useRef(new Animated.Value(0)).current;
  const indicatorW = useRef(new Animated.Value(80)).current;

  useEffect(() => {
    const layout = tabLayouts[activeFilter];
    if (layout && isSm) {
      Animated.parallel([
        Animated.spring(indicatorX, {
          toValue: layout.x,
          useNativeDriver: false,
          tension: 130,
          friction: 17,
        }),
        Animated.spring(indicatorW, {
          toValue: layout.width,
          useNativeDriver: false,
          tension: 130,
          friction: 17,
        }),
      ]).start();
    }
  }, [activeFilter, tabLayouts, isSm, indicatorX, indicatorW]);

  const handleTabLayout = (key: FilterOption, e: LayoutChangeEvent) => {
    const { x, width: w } = e.nativeEvent.layout;
    setTabLayouts((prev) => {
      const curr = prev[key];
      if (curr && curr.x === x && curr.width === w) return prev;
      return { ...prev, [key]: { x, width: w } };
    });
  };

  const filtered =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const cardWidthStyle = isLg
    ? styles.cardThird
    : isMd
      ? styles.cardHalf
      : styles.cardFull;

  return (
    <View style={[styles.section, isSm && styles.sectionSm]}>
      <View style={[styles.container, isSm && styles.containerSm]}>
        {/* Header + Minimalist Underline Filter Bar */}
        <View style={[styles.headerRow, isLg && styles.headerRowLg]}>
          <View style={styles.headerTextCol}>
            <Text style={styles.eyebrow}>ARCHIVE &amp; CASE STUDIES</Text>
            <Text style={[styles.title, isSm && styles.titleSm]}>
              Selected Works &amp; Media Gallery
            </Text>
            <Text style={styles.subtitle}>
              Software builds, corporate identity systems, editorial photography, and
              commercial video reels. Select any entry for full media and technical notes.
            </Text>
          </View>
        </View>

        <View style={styles.filterBarWrap}>
          <View style={styles.filterBar}>
            {isSm && tabLayouts[activeFilter] && (
              <Animated.View
                pointerEvents="none"
                style={[
                  styles.filterUnderline,
                  {
                    left: indicatorX,
                    width: indicatorW,
                  },
                ]}
              />
            )}
            {FILTER_TABS.map((tab) => {
              const isActive = tab.key === activeFilter;
              return (
                <Pressable
                  key={tab.key}
                  onLayout={(e) => handleTabLayout(tab.key, e)}
                  onPress={() => onFilterChange(tab.key)}
                  style={[
                    styles.filterBtn,
                    !isSm && isActive && styles.filterBtnActiveMobile,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterBtnText,
                      isActive ? styles.filterBtnTextActive : styles.filterBtnTextMuted,
                    ]}
                  >
                    {tab.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Grid */}
        {filtered.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No works in this category yet.</Text>
            <Text style={styles.emptyDesc}>
              Select another filter above to view published projects and media.
            </Text>
          </View>
        ) : (
          <View style={[styles.grid, (isMd || isLg) && styles.gridMulti]}>
            {filtered.map((project) => {
              const src = project.mediaUrl;
              const hasMedia = Boolean(project.mediaSource || src);
              const isVideo = Boolean(src && project.mediaType === 'video');

              return (
                <Pressable
                  key={project.id}
                  onPress={() => onSelectProject(project)}
                  style={({ pressed }) => [
                    styles.card,
                    cardWidthStyle,
                    pressed && styles.cardPressed,
                  ]}
                >
                  <View>
                    {hasMedia && (
                      <View style={styles.mediaWrap}>
                        <ResponsiveMediaBox
                          uri={src}
                          source={project.mediaSource}
                          mediaType={isVideo ? 'video' : 'image'}
                          posterUrl={project.posterUrl}
                          fallbackUri={FALLBACK_IMAGE}
                          maxHeight={mediaMaxHeight}
                          darkBackground={isVideo}
                        >
                          {isVideo && (
                            <View style={styles.videoPlayChip}>
                              <FontAwesome6 name="play" size={9} color={Colors.white} />
                              <Text style={styles.videoChipText}>REEL</Text>
                            </View>
                          )}
                        </ResponsiveMediaBox>
                      </View>
                    )}

                    <View style={styles.cardBody}>
                      <View style={styles.metaRow}>
                        <Text style={styles.categoryMeta}>
                          {project.category.toUpperCase()}
                        </Text>
                        <FontAwesome6
                          name="arrow-up-right-from-square"
                          size={10}
                          color={Colors.slateLight}
                        />
                      </View>

                      <Text style={styles.cardTitle}>{project.title}</Text>
                      <Text style={styles.cardSubtitle}>{project.subtitle}</Text>
                      <Text style={styles.cardDesc} numberOfLines={2}>
                        {project.description}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.stackFooter}>
                    <Text style={styles.stackLine} numberOfLines={1}>
                      {(project.stack || []).slice(0, 4).join('  ·  ')}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    backgroundColor: Colors.white,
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
    marginBottom: 24,
  },
  headerRowLg: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  headerTextCol: {
    maxWidth: 620,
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
    marginTop: 8,
  },
  filterBarWrap: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.hairline,
    marginBottom: 32,
  },
  filterBar: {
    position: 'relative',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
  },
  filterUnderline: {
    position: 'absolute',
    bottom: -1,
    height: 2,
    backgroundColor: Colors.ink,
  },
  filterBtn: {
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
  filterBtnActiveMobile: {
    borderBottomWidth: 2,
    borderBottomColor: Colors.ink,
  },
  filterBtnText: {
    fontFamily: FontFamilies.sansMedium,
    fontSize: 13.5,
  },
  filterBtnTextActive: {
    fontFamily: FontFamilies.sansSemiBold,
    color: Colors.ink,
  },
  filterBtnTextMuted: {
    color: Colors.slateMuted,
  },
  emptyBox: {
    borderRadius: 8,
    backgroundColor: Colors.paper,
    borderWidth: 1,
    borderColor: Colors.hairline,
    padding: 44,
    alignItems: 'center',
  },
  emptyTitle: {
    fontFamily: FontFamilies.displayBold,
    fontSize: 17,
    color: Colors.ink,
  },
  emptyDesc: {
    fontFamily: FontFamilies.sans,
    fontSize: 13,
    color: Colors.slateMuted,
    marginTop: 6,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'column',
    gap: 28,
  },
  gridMulti: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 24,
  },
  cardFull: {
    width: '100%',
  },
  cardHalf: {
    width: '48%',
  },
  cardThird: {
    width: '31.5%',
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.hairline,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  cardPressed: {
    borderColor: Colors.ink,
  },
  mediaWrap: {
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: Colors.hairline,
  },
  videoPlayChip: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    backgroundColor: 'rgba(9, 9, 11, 0.82)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  videoChipText: {
    fontFamily: FontFamilies.monoSemiBold,
    fontSize: 9.5,
    letterSpacing: 0.8,
    color: Colors.white,
  },
  cardBody: {
    padding: 20,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  categoryMeta: {
    fontFamily: FontFamilies.monoMedium,
    fontSize: 10.5,
    letterSpacing: 0.8,
    color: Colors.royal,
  },
  cardTitle: {
    fontFamily: FontFamilies.displayBold,
    fontSize: 18,
    lineHeight: 24,
    color: Colors.ink,
    letterSpacing: -0.2,
  },
  cardSubtitle: {
    fontFamily: FontFamilies.sans,
    fontSize: 12.5,
    color: Colors.slateMuted,
    marginTop: 3,
  },
  cardDesc: {
    fontFamily: FontFamilies.sans,
    fontSize: 13.5,
    lineHeight: 20,
    color: Colors.slateMuted,
    marginTop: 12,
  },
  stackFooter: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.hairline,
    backgroundColor: Colors.paper,
  },
  stackLine: {
    fontFamily: FontFamilies.mono,
    fontSize: 11,
    color: Colors.slateMuted,
  },
});
