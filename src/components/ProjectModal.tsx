import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Video } from 'expo-av';
import { FontAwesome6 } from '@expo/vector-icons';
import { Breakpoints, Colors, FontFamilies } from '../theme/tokens';
import { PortfolioWork } from '../types/portfolio';
import { ResponsiveMediaBox } from './ResponsiveMediaBox';

interface ProjectModalProps {
  project: PortfolioWork | null;
  onClose: () => void;
  onRequestConsultation: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onRequestConsultation,
}) => {
  const { width, height } = useWindowDimensions();
  const isSm = width >= Breakpoints.sm;
  const mediaMaxHeight = Math.max(200, Math.round(height * 0.5));
  const videoRef = useRef<Video | null>(null);
  const scaleAnim = useRef(new Animated.Value(0.96)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (project) {
      scaleAnim.setValue(0.96);
      opacityAnim.setValue(0);
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          tension: 95,
          friction: 14,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 240,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [project, scaleAnim, opacityAnim]);

  const handleClose = async () => {
    try {
      if (videoRef.current) {
        await videoRef.current.pauseAsync();
      }
    } catch {
      // ignore if already unmounted
    }
    onClose();
  };

  if (!project) return null;

  const hasMedia = Boolean(project.mediaSource || project.mediaUrl);

  return (
    <Modal visible={Boolean(project)} transparent animationType="fade" onRequestClose={handleClose}>
      <Pressable style={styles.backdrop} onPress={handleClose}>
        <Animated.View
          style={[
            styles.panel,
            { opacity: opacityAnim, transform: [{ scale: scaleAnim }] },
          ]}
        >
          <Pressable onPress={() => {}} style={styles.panelInner}>
            {/* Modal Header */}
            <View style={[styles.header, isSm && styles.headerSm]}>
              <View style={{ flex: 1 }}>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryText}>{project.category}</Text>
                </View>
                <Text style={[styles.title, isSm && styles.titleSm]}>{project.title}</Text>
                <Text style={styles.subtitle}>{project.subtitle}</Text>
              </View>
              <Pressable
                onPress={handleClose}
                style={({ pressed }) => [
                  styles.closeBtn,
                  pressed && { backgroundColor: Colors.alabaster },
                ]}
                accessibilityLabel="Close Case Study"
              >
                <FontAwesome6 name="xmark" size={15} color={Colors.ink} />
              </Pressable>
            </View>

            {/* Modal Body */}
            <ScrollView
              style={styles.scrollBody}
              contentContainerStyle={[styles.scrollContent, isSm && styles.scrollContentSm]}
            >
              {hasMedia && (
                <View style={styles.mediaStage}>
                  <ResponsiveMediaBox
                    uri={project.mediaUrl}
                    source={project.mediaSource}
                    mediaType={project.mediaType === 'video' ? 'video' : 'image'}
                    posterUrl={project.posterUrl}
                    maxHeight={mediaMaxHeight}
                    videoRef={videoRef}
                    interactiveVideo
                    darkBackground={project.mediaType === 'video'}
                  />
                </View>
              )}

              <View>
                <Text style={styles.sectionLabel}>PROJECT OVERVIEW &amp; NOTES</Text>
                <Text style={[styles.description, isSm && styles.descriptionSm]}>
                  {project.description}
                </Text>
              </View>

              {project.deliverables && project.deliverables.length > 0 && (
                <View>
                  <Text style={styles.sectionLabel}>DELIVERABLES &amp; ARCHITECTURE</Text>
                  <View style={styles.deliverablesList}>
                    {project.deliverables.map((item) => (
                      <View key={item} style={styles.deliverableRow}>
                        <FontAwesome6
                          name="check"
                          size={12}
                          color={Colors.royal}
                          style={{ marginTop: 3 }}
                        />
                        <Text style={styles.deliverableText}>{item}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}

              <View>
                <Text style={styles.sectionLabel}>TECHNOLOGIES &amp; TAGS</Text>
                <View style={styles.stackWrap}>
                  {(project.stack || []).map((tech) => (
                    <View key={tech} style={styles.stackPill}>
                      <Text style={styles.stackText}>{tech}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <View style={[styles.footerCtaRow, isSm && styles.footerCtaRowSm]}>
                <Text style={styles.footerPrompt}>
                  Interested in commissioning a similar project or shoot?
                </Text>
                <Pressable
                  onPress={async () => {
                    await handleClose();
                    onRequestConsultation();
                  }}
                  style={({ pressed }) => [
                    styles.bookBtn,
                    pressed && { backgroundColor: Colors.royalHover },
                  ]}
                >
                  <Text style={styles.bookBtnText}>Request Consultation →</Text>
                </Pressable>
              </View>
            </ScrollView>
          </Pressable>
        </Animated.View>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.58)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  panel: {
    width: '100%',
    maxWidth: 768,
    maxHeight: '92%',
    borderRadius: 8,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.hairline,
    overflow: 'hidden',
    shadowColor: Colors.ink,
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.2,
    shadowRadius: 28,
    elevation: 16,
  },
  panelInner: {
    maxHeight: '100%',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 18,
    backgroundColor: Colors.alabaster,
    borderBottomWidth: 1,
    borderBottomColor: Colors.hairline,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 14,
  },
  headerSm: {
    paddingHorizontal: 30,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: Colors.royalTint,
  },
  categoryText: {
    fontFamily: FontFamilies.sansBold,
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: Colors.royal,
  },
  title: {
    fontFamily: FontFamilies.displayBold,
    fontSize: 20,
    color: Colors.ink,
    marginTop: 8,
  },
  titleSm: {
    fontSize: 24,
  },
  subtitle: {
    fontFamily: FontFamilies.sans,
    fontSize: 13,
    color: Colors.slateMuted,
    marginTop: 3,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.hairline,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollBody: {
    flexGrow: 0,
  },
  scrollContent: {
    padding: 20,
    gap: 22,
  },
  scrollContentSm: {
    padding: 30,
  },
  mediaStage: {
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.hairline,
  },
  sectionLabel: {
    fontFamily: FontFamilies.sansBold,
    fontSize: 11,
    letterSpacing: 0.9,
    color: Colors.slateMuted,
    marginBottom: 8,
  },
  description: {
    fontFamily: FontFamilies.sans,
    fontSize: 14,
    lineHeight: 22,
    color: Colors.ink,
  },
  descriptionSm: {
    fontSize: 15.5,
    lineHeight: 24,
  },
  deliverablesList: {
    gap: 10,
  },
  deliverableRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  deliverableText: {
    fontFamily: FontFamilies.sans,
    fontSize: 14,
    lineHeight: 21,
    color: Colors.ink,
    flex: 1,
  },
  stackWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  stackPill: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 6,
    backgroundColor: Colors.alabaster,
    borderWidth: 1,
    borderColor: Colors.hairline,
  },
  stackText: {
    fontFamily: FontFamilies.sansMedium,
    fontSize: 12,
    color: Colors.ink,
  },
  footerCtaRow: {
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: Colors.hairline,
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 12,
  },
  footerCtaRowSm: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footerPrompt: {
    fontFamily: FontFamilies.sans,
    fontSize: 12.5,
    color: Colors.slateMuted,
  },
  bookBtn: {
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 6,
    backgroundColor: Colors.ink,
    alignItems: 'center',
  },
  bookBtnText: {
    fontFamily: FontFamilies.sansSemiBold,
    fontSize: 13.5,
    color: Colors.white,
  },
});
