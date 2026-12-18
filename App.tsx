import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  SafeAreaProvider,
  SafeAreaView,
  initialWindowMetrics,
} from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import {
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import {
  JetBrainsMono_400Regular,
  JetBrainsMono_500Medium,
  JetBrainsMono_600SemiBold,
} from '@expo-google-fonts/jetbrains-mono';

import { DEFAULT_PROJECTS } from './src/data/defaultProjects';
import {
  loadAllWorks,
  restoreDefaultWorks,
  saveWorksBatch,
} from './src/storage/portfolioStorage';
import { Colors } from './src/theme/tokens';
import {
  FilterOption,
  PortfolioWork,
  SectionKey,
  ToastState,
} from './src/types/portfolio';

import { Navbar } from './src/components/Navbar';
import { HeroSection } from './src/components/HeroSection';
import { ExpertiseSection } from './src/components/ExpertiseSection';
import { WorksGallerySection } from './src/components/WorksGallerySection';
import { AboutSection } from './src/components/AboutSection';
import { TravisUnfilteredSection } from './src/components/TravisUnfilteredSection';
import { ContactSection } from './src/components/ContactSection';
import { Footer } from './src/components/Footer';
import { ProjectModal } from './src/components/ProjectModal';
import { CreatorPortalModal } from './src/components/CreatorPortalModal';
import { GestureOverlay } from './src/components/GestureOverlay';
import { Toast } from './src/components/Toast';

const FALLBACK_WEB_METRICS = {
  frame: { x: 0, y: 0, width: 1280, height: 800 },
  insets: { top: 0, right: 0, bottom: 0, left: 0 },
};

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Unable to render portfolio</Text>
          <Text style={styles.errorText}>{this.state.error.message}</Text>
        </View>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
    JetBrainsMono_400Regular,
    JetBrainsMono_500Medium,
    JetBrainsMono_600SemiBold,
  });

  const [projects, setProjects] = useState<PortfolioWork[]>(DEFAULT_PROJECTS);
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioWork | null>(null);
  const [creatorPortalOpen, setCreatorPortalOpen] = useState(false);

  const [toast, setToast] = useState<ToastState>({
    visible: false,
    title: '',
    message: '',
  });
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scrollViewRef = useRef<ScrollView | null>(null);
  const sectionOffsetsRef = useRef<Record<SectionKey, number>>({
    home: 0,
    expertise: 0,
    work: 0,
    about: 0,
    'travis-unfiltered': 0,
    contact: 0,
  });

  const scrollY = useRef(new Animated.Value(0)).current;
  const [maxScroll, setMaxScroll] = useState(1);
  const contentHeightRef = useRef(1);
  const viewportHeightRef = useRef(1);

  const showToast = useCallback((title: string, message: string) => {
    setToast({ visible: true, title, message });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 4800);
  }, []);

  const openCreatorVault = useCallback(() => {
    setCreatorPortalOpen(true);
    showToast(
      'Creator Vault Unlocked',
      'Welcome back, Angelo. You can now publish or manage your works.'
    );
  }, [showToast]);

  // Load persisted works on mount
  useEffect(() => {
    let mounted = true;
    loadAllWorks().then((works) => {
      if (mounted && works.length > 0) {
        setProjects(works);
      } else if (mounted) {
        setProjects(works);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Web keyboard shortcuts: Ctrl/Cmd + Shift + U to unlock vault, Escape to close modals
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setCreatorPortalOpen(false);
      }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'u') {
        e.preventDefault();
        openCreatorVault();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openCreatorVault]);

  const updateMaxScroll = useCallback(() => {
    const next = Math.max(1, contentHeightRef.current - viewportHeightRef.current);
    setMaxScroll(next);
  }, []);

  const handleScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const y = e.nativeEvent.contentOffset.y;
      scrollY.setValue(y);
    },
    [scrollY]
  );

  const scrollProgress = useMemo(
    () =>
      scrollY.interpolate({
        inputRange: [0, maxScroll],
        outputRange: ['0%', '100%'],
        extrapolate: 'clamp',
      }),
    [scrollY, maxScroll]
  );

  const navigateToSection = useCallback((section: SectionKey) => {
    const y = sectionOffsetsRef.current[section] ?? 0;
    scrollViewRef.current?.scrollTo({ y, animated: true });
  }, []);

  const registerSectionOffset = useCallback(
    (section: SectionKey) => (y: number) => {
      sectionOffsetsRef.current[section] = y;
    },
    []
  );

  const handlePublishWork = useCallback(
    async (newWork: PortfolioWork) => {
      const shifted = projects.map((p, idx) => ({ ...p, order: idx + 1 }));
      const next = [newWork, ...shifted];
      setProjects(next);
      await saveWorksBatch(next);
    },
    [projects]
  );

  const handleDeleteWork = useCallback(
    async (id: string) => {
      const next = projects.filter((w) => w.id !== id);
      setProjects(next);
      await saveWorksBatch(next);
    },
    [projects]
  );

  const handleRestoreDefaults = useCallback(async () => {
    const defaults = await restoreDefaultWorks();
    setProjects(defaults);
    showToast('Defaults Restored', 'Original portfolio works have been restored.');
  }, [showToast]);

  const handleImportWorks = useCallback(async (imported: PortfolioWork[]) => {
    setProjects(imported);
    await saveWorksBatch(imported);
  }, []);

  return (
    <AppErrorBoundary>
      <SafeAreaProvider initialMetrics={initialWindowMetrics ?? FALLBACK_WEB_METRICS}>
        <StatusBar style="dark" backgroundColor={Colors.white} />
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <GestureOverlay onUnlockVault={openCreatorVault}>
          <View style={styles.root}>
            {/* Sticky Navigation Bar */}
            <Navbar scrollProgress={scrollProgress} onNavigate={navigateToSection} />

            {/* Main Scrollable Content */}
            <ScrollView
              ref={scrollViewRef}
              style={styles.scrollView}
              onScroll={handleScroll}
              scrollEventThrottle={16}
              onContentSizeChange={(_w, h) => {
                contentHeightRef.current = h;
                updateMaxScroll();
              }}
              onLayout={(e) => {
                viewportHeightRef.current = e.nativeEvent.layout.height;
                updateMaxScroll();
              }}
              keyboardShouldPersistTaps="handled"
            >
              <View
                onLayout={(e) =>
                  registerSectionOffset('home')(e.nativeEvent.layout.y)
                }
              >
                <HeroSection onNavigate={navigateToSection} />
              </View>

              <View
                onLayout={(e) =>
                  registerSectionOffset('expertise')(e.nativeEvent.layout.y)
                }
              >
                <ExpertiseSection />
              </View>

              <View
                onLayout={(e) =>
                  registerSectionOffset('work')(e.nativeEvent.layout.y)
                }
              >
                <WorksGallerySection
                  projects={projects}
                  activeFilter={activeFilter}
                  onFilterChange={setActiveFilter}
                  onSelectProject={setSelectedProject}
                />
              </View>

              <View
                onLayout={(e) =>
                  registerSectionOffset('about')(e.nativeEvent.layout.y)
                }
              >
                <AboutSection onNavigate={navigateToSection} />
              </View>

              <View
                onLayout={(e) =>
                  registerSectionOffset('travis-unfiltered')(e.nativeEvent.layout.y)
                }
              >
                <TravisUnfilteredSection />
              </View>

              <View
                onLayout={(e) =>
                  registerSectionOffset('contact')(e.nativeEvent.layout.y)
                }
              >
                <ContactSection onShowToast={showToast} />
              </View>

              <Footer
                onNavigate={navigateToSection}
                onUnlockVault={openCreatorVault}
              />
            </ScrollView>

            {/* Case Study & Media Lightbox Modal */}
            <ProjectModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
              onRequestConsultation={() => navigateToSection('contact')}
            />

            {/* Hidden Private Creator Upload Portal */}
            <CreatorPortalModal
              visible={creatorPortalOpen}
              projects={projects}
              onClose={() => setCreatorPortalOpen(false)}
              onPublishWork={handlePublishWork}
              onDeleteWork={handleDeleteWork}
              onRestoreDefaults={handleRestoreDefaults}
              onImportWorks={handleImportWorks}
              onShowToast={showToast}
            />

            {/* Toast Notification */}
            <Toast toast={toast} />
          </View>
        </GestureOverlay>
      </SafeAreaView>
      </SafeAreaProvider>
    </AppErrorBoundary>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  root: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollView: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: Colors.white,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.ink,
    marginBottom: 8,
  },
  errorText: {
    fontSize: 14,
    color: Colors.slateMuted,
    textAlign: 'center',
  },
});
