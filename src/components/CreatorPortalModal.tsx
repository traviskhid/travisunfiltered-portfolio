import React, { useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { FontAwesome6 } from '@expo/vector-icons';
import { Breakpoints, Colors, FontFamilies } from '../theme/tokens';
import { MediaType, PortfolioWork, WorkCategory } from '../types/portfolio';
import { BrandPlaque } from './BrandPlaque';
import { SelectModal, SelectOption } from './SelectModal';

interface CreatorPortalModalProps {
  visible: boolean;
  projects: PortfolioWork[];
  onClose: () => void;
  onPublishWork: (work: PortfolioWork) => Promise<void>;
  onDeleteWork: (id: string) => Promise<void>;
  onRestoreDefaults: () => Promise<void>;
  onImportWorks: (works: PortfolioWork[]) => Promise<void>;
  onShowToast: (title: string, message: string) => void;
}

const CATEGORY_OPTIONS: SelectOption<WorkCategory>[] = [
  { value: 'Images & Photography', label: 'Images & Photography' },
  { value: 'Videos & Reels', label: 'Videos & Reels' },
  { value: 'Software & Apps', label: 'Software & Apps' },
  { value: 'Design & Branding', label: 'Design & Branding' },
];

const MEDIA_TYPE_OPTIONS: SelectOption<MediaType>[] = [
  { value: 'image', label: 'Image (JPG, PNG, WebP)' },
  { value: 'video', label: 'Video (MP4, MOV, WebM)' },
];

export const CreatorPortalModal: React.FC<CreatorPortalModalProps> = ({
  visible,
  projects,
  onClose,
  onPublishWork,
  onDeleteWork,
  onRestoreDefaults,
  onImportWorks,
  onShowToast,
}) => {
  const { width } = useWindowDimensions();
  const isSm = width >= Breakpoints.sm;

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<WorkCategory>('Images & Photography');
  const [mediaType, setMediaType] = useState<MediaType>('image');
  const [subtitle, setSubtitle] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [pickedFileStatus, setPickedFileStatus] = useState(
    'Supports local photos & videos directly from your phone or laptop.'
  );
  const [description, setDescription] = useState('');
  const [tagsRaw, setTagsRaw] = useState('');
  const [publishing, setPublishing] = useState(false);

  const [categoryPickerOpen, setCategoryPickerOpen] = useState(false);
  const [mediaTypePickerOpen, setMediaTypePickerOpen] = useState(false);

  const pickLocalMedia = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images', 'videos'],
        quality: 0.9,
      });

      if (result.canceled || !result.assets || result.assets.length === 0) return;
      const asset = result.assets[0];
      setMediaUrl(asset.uri);
      if (asset.type === 'video') {
        setMediaType('video');
        setCategory('Videos & Reels');
      } else {
        setMediaType('image');
      }
      const sizeStr = asset.fileSize
        ? ` (${(asset.fileSize / (1024 * 1024)).toFixed(2)} MB)`
        : '';
      setPickedFileStatus(`Ready: ${asset.fileName || 'Selected Media'}${sizeStr}`);
    } catch {
      onShowToast('Picker Notice', 'Unable to open media library on this device.');
    }
  };

  const handlePublish = async () => {
    if (!title.trim() || !subtitle.trim() || !description.trim()) {
      onShowToast(
        'Missing Fields',
        'Please complete Title, Client/Context Subtitle, and Description.'
      );
      return;
    }

    setPublishing(true);
    try {
      const stack = tagsRaw.trim()
        ? tagsRaw
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean)
        : ['TravisUnfiltered'];

      const newWork: PortfolioWork = {
        id: 'tu-' + Date.now(),
        title: title.trim(),
        subtitle: subtitle.trim(),
        category,
        mediaType,
        mediaUrl: mediaUrl.trim(),
        description: description.trim(),
        stack,
        order: 0,
      };

      await onPublishWork(newWork);
      setTitle('');
      setSubtitle('');
      setMediaUrl('');
      setDescription('');
      setTagsRaw('');
      setPickedFileStatus('Supports local photos & videos directly from your phone or laptop.');
      onShowToast(
        'Work Published Live',
        `"${newWork.title}" is now visible in your Selected Works & Media Gallery.`
      );
    } catch {
      onShowToast('Upload Notice', 'Could not save work. Try a smaller file or direct URL.');
    } finally {
      setPublishing(false);
    }
  };

  const handleExportJson = async () => {
    const json = JSON.stringify(projects, null, 2);
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'travisunfiltered-portfolio-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      onShowToast('Backup Exported', 'Portfolio metadata downloaded as JSON.');
      return;
    }

    try {
      const baseDir = FileSystem.documentDirectory ?? FileSystem.cacheDirectory;
      if (!baseDir) {
        onShowToast('Export Error', 'No writable directory available on this device.');
        return;
      }
      const fileUri = `${baseDir}travisunfiltered-portfolio-backup.json`;
      await FileSystem.writeAsStringAsync(fileUri, json);
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(fileUri, { mimeType: 'application/json' });
      }
      onShowToast('Backup Exported', 'Portfolio metadata exported as JSON.');
    } catch {
      onShowToast('Export Error', 'Unable to export JSON backup.');
    }
  };

  const handleImportJson = async () => {
    try {
      const res = await DocumentPicker.getDocumentAsync({
        type: 'application/json',
        copyToCacheDirectory: true,
      });
      if (res.canceled || !res.assets || res.assets.length === 0) return;
      const asset = res.assets[0];
      let text = '';
      if (Platform.OS === 'web' && asset.file) {
        text = await asset.file.text();
      } else {
        text = await FileSystem.readAsStringAsync(asset.uri);
      }
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed)) {
        await onImportWorks(parsed);
        onShowToast('Backup Imported', `Loaded ${parsed.length} works into your gallery.`);
      } else {
        onShowToast('Import Error', 'JSON file must contain an array of works.');
      }
    } catch {
      onShowToast('Import Error', 'Invalid JSON backup file.');
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.panel} onPress={() => {}}>
          {/* Portal Header */}
          <View style={[styles.header, isSm && styles.headerSm]}>
            <View style={styles.headerBrandGroup}>
              <BrandPlaque size="md" surface="plaque" />
              <View style={styles.headerMeta}>
                <View style={styles.titleRow}>
                  <Text style={styles.headerTitle}>Private Creator Vault</Text>
                  <View style={styles.unlockedBadge}>
                    <Text style={styles.unlockedText}>UNLOCKED</Text>
                  </View>
                </View>
                <Text style={styles.headerSubtitle}>
                  Publish new images, videos, apps, or brand works live to your portfolio
                </Text>
              </View>
            </View>

            <Pressable
              onPress={onClose}
              style={({ pressed }) => [
                styles.lockBtn,
                pressed && { backgroundColor: 'rgba(255,255,255,0.2)' },
              ]}
            >
              <FontAwesome6 name="lock" size={11} color={Colors.white} />
              <Text style={styles.lockBtnText}>Lock Vault</Text>
            </Pressable>
          </View>

          {/* Portal Body */}
          <ScrollView
            style={styles.bodyScroll}
            contentContainerStyle={[styles.bodyContent, isSm && styles.bodyContentSm]}
          >
            {/* Secret Access Reminder Banner */}
            <View style={[styles.banner, isSm && styles.bannerSm]}>
              <View style={styles.bannerInfo}>
                <FontAwesome6
                  name="fingerprint"
                  size={15}
                  color={Colors.royal}
                  style={{ marginTop: 2 }}
                />
                <Text style={styles.bannerText}>
                  <Text style={styles.boldInk}>Private Access Gestures:</Text> Press &amp;
                  hold (0.4s) anywhere on the site and draw a{' '}
                  <Text style={styles.boldInk}>“Z”</Text> or{' '}
                  <Text style={styles.boldInk}>“V”</Text> stroke, tap the{' '}
                  <Text style={styles.boldInk}>TU</Text> footer badge 5 times rapidly, or
                  press <Text style={styles.kbd}>Ctrl+Shift+U</Text>.
                </Text>
              </View>

              <View style={styles.backupActions}>
                <Pressable onPress={handleExportJson} style={styles.backupBtn}>
                  <Text style={styles.backupBtnText}>Export JSON</Text>
                </Pressable>
                <Pressable onPress={handleImportJson} style={styles.backupBtn}>
                  <Text style={styles.backupBtnText}>Import JSON</Text>
                </Pressable>
              </View>
            </View>

            {/* Upload / Publish New Work Form */}
            <View style={styles.formSection}>
              <View style={styles.formHeader}>
                <Text style={styles.formHeading}>Publish New Work to Live Gallery</Text>
                <Text style={styles.formStorageHint}>
                  Saved locally in device AsyncStorage
                </Text>
              </View>

              <View style={[styles.twoCol, isSm && styles.twoColRow]}>
                <View style={isSm ? styles.halfCol : undefined}>
                  <Text style={styles.fieldLabel}>WORK TITLE *</Text>
                  <TextInput
                    value={title}
                    onChangeText={setTitle}
                    placeholder="e.g. Accra Nightlife Reel or Brand Logo"
                    placeholderTextColor={Colors.slateLight}
                    style={styles.input}
                  />
                </View>

                <View style={isSm ? styles.halfCol : undefined}>
                  <Text style={styles.fieldLabel}>GALLERY TAB CATEGORY *</Text>
                  <Pressable
                    onPress={() => setCategoryPickerOpen(true)}
                    style={styles.selectBtn}
                  >
                    <Text style={styles.selectBtnText}>{category}</Text>
                    <FontAwesome6
                      name="chevron-down"
                      size={12}
                      color={Colors.slateMuted}
                    />
                  </Pressable>
                </View>
              </View>

              <View style={[styles.twoCol, isSm && styles.twoColRow]}>
                <View style={isSm ? styles.halfCol : undefined}>
                  <Text style={styles.fieldLabel}>MEDIA TYPE *</Text>
                  <Pressable
                    onPress={() => setMediaTypePickerOpen(true)}
                    style={styles.selectBtn}
                  >
                    <Text style={styles.selectBtnText}>
                      {mediaType === 'video'
                        ? 'Video (MP4, MOV, WebM)'
                        : 'Image (JPG, PNG, WebP)'}
                    </Text>
                    <FontAwesome6
                      name="chevron-down"
                      size={12}
                      color={Colors.slateMuted}
                    />
                  </Pressable>
                </View>

                <View style={isSm ? styles.halfCol : undefined}>
                  <Text style={styles.fieldLabel}>CLIENT / CONTEXT SUBTITLE *</Text>
                  <TextInput
                    value={subtitle}
                    onChangeText={setSubtitle}
                    placeholder="e.g. Commercial Shoot • Central University"
                    placeholderTextColor={Colors.slateLight}
                    style={styles.input}
                  />
                </View>
              </View>

              {/* Local Media Picker + Direct URL */}
              <View style={[styles.mediaUploadBox, isSm && styles.twoColRow]}>
                <View style={isSm ? styles.halfCol : undefined}>
                  <Text style={styles.uploadLabel}>
                    Upload Image or Video File
                  </Text>
                  <Pressable
                    onPress={pickLocalMedia}
                    style={({ pressed }) => [
                      styles.pickerBtn,
                      pressed && { backgroundColor: Colors.alabaster },
                    ]}
                  >
                    <FontAwesome6
                      name="cloud-arrow-up"
                      size={13}
                      color={Colors.royal}
                    />
                    <Text style={styles.pickerBtnText}>Choose from Device</Text>
                  </Pressable>
                  <Text style={styles.uploadStatus}>{pickedFileStatus}</Text>
                </View>

                <View style={isSm ? styles.halfCol : undefined}>
                  <Text style={styles.uploadLabel}>Or Paste Direct Image / Video URL</Text>
                  <TextInput
                    value={mediaUrl}
                    onChangeText={setMediaUrl}
                    placeholder="https://example.com/media.mp4 or .jpg"
                    placeholderTextColor={Colors.slateLight}
                    autoCapitalize="none"
                    style={styles.inputWhite}
                  />
                  <Text style={styles.uploadStatus}>
                    Optional if you already chose a local file on the left.
                  </Text>
                </View>
              </View>

              <View>
                <Text style={styles.fieldLabel}>DESCRIPTION &amp; STORY *</Text>
                <TextInput
                  value={description}
                  onChangeText={setDescription}
                  placeholder="Describe the project, shoot direction, editing style, or client objective..."
                  placeholderTextColor={Colors.slateLight}
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                  style={[styles.input, styles.textArea]}
                />
              </View>

              <View>
                <Text style={styles.fieldLabel}>TOOLS &amp; TAGS (COMMA-SEPARATED)</Text>
                <TextInput
                  value={tagsRaw}
                  onChangeText={setTagsRaw}
                  placeholder="e.g. CapCut, 4K Mobile Video, TravisUnfiltered, Commercial"
                  placeholderTextColor={Colors.slateLight}
                  style={styles.input}
                />
              </View>

              <View style={styles.publishRow}>
                <Pressable
                  disabled={publishing}
                  onPress={handlePublish}
                  style={({ pressed }) => [
                    styles.publishBtn,
                    pressed && { backgroundColor: Colors.royalHover },
                    publishing && { opacity: 0.7 },
                  ]}
                >
                  <FontAwesome6 name="plus" size={13} color={Colors.white} />
                  <Text style={styles.publishBtnText}>
                    {publishing ? 'Publishing...' : 'Publish to Live Portfolio'}
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* Manage Published Works Ledger */}
            <View style={styles.ledgerSection}>
              <View style={styles.ledgerHeader}>
                <Text style={styles.ledgerHeading}>
                  Manage Gallery Items ({projects.length})
                </Text>
                <Pressable onPress={onRestoreDefaults}>
                  <Text style={styles.restoreText}>Restore Default Works</Text>
                </Pressable>
              </View>

              <View style={styles.ledgerList}>
                {projects.map((item, index) => (
                  <View
                    key={item.id}
                    style={[
                      styles.ledgerItem,
                      index > 0 && styles.ledgerItemBorder,
                    ]}
                  >
                    <View style={styles.ledgerItemMeta}>
                      <View style={styles.ledgerBadges}>
                        <View style={styles.catBadge}>
                          <Text style={styles.catBadgeText}>{item.category}</Text>
                        </View>
                        <Text style={styles.mediaTypeLabel}>
                          {(item.mediaType || 'image').toUpperCase()}
                        </Text>
                      </View>
                      <Text style={styles.itemTitle} numberOfLines={1}>
                        {item.title}
                      </Text>
                      <Text style={styles.itemSub} numberOfLines={1}>
                        {item.subtitle}
                      </Text>
                    </View>

                    <Pressable
                      onPress={() => onDeleteWork(item.id)}
                      style={({ pressed }) => [
                        styles.deleteBtn,
                        pressed && { backgroundColor: Colors.red50 },
                      ]}
                    >
                      <FontAwesome6
                        name="trash-can"
                        size={11}
                        color={Colors.slateMuted}
                      />
                      <Text style={styles.deleteBtnText}>Delete</Text>
                    </Pressable>
                  </View>
                ))}
              </View>
            </View>
          </ScrollView>
        </Pressable>
      </Pressable>

      <SelectModal
        visible={categoryPickerOpen}
        title="Gallery Tab Category"
        options={CATEGORY_OPTIONS}
        selectedValue={category}
        onSelect={setCategory}
        onClose={() => setCategoryPickerOpen(false)}
      />

      <SelectModal
        visible={mediaTypePickerOpen}
        title="Media Type"
        options={MEDIA_TYPE_OPTIONS}
        selectedValue={mediaType}
        onSelect={setMediaType}
        onClose={() => setMediaTypePickerOpen(false)}
      />
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  panel: {
    width: '100%',
    maxWidth: 896,
    maxHeight: '92%',
    borderRadius: 16,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.hairline,
    overflow: 'hidden',
  },
  header: {
    backgroundColor: Colors.obsidian,
    borderBottomWidth: 1,
    borderBottomColor: Colors.slate800,
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    flexWrap: 'wrap',
  },
  headerSm: {
    paddingHorizontal: 28,
  },
  headerBrandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },
  headerMeta: {
    borderLeftWidth: 1,
    borderLeftColor: Colors.slate700,
    paddingLeft: 14,
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  headerTitle: {
    fontFamily: FontFamilies.displayBold,
    fontSize: 16.5,
    color: Colors.white,
  },
  unlockedBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: Colors.crimsonTint,
    borderWidth: 1,
    borderColor: Colors.crimsonBorder,
  },
  unlockedText: {
    fontFamily: FontFamilies.monoMedium,
    fontSize: 10,
    color: Colors.crimsonTextLight,
  },
  headerSubtitle: {
    fontFamily: FontFamilies.sans,
    fontSize: 12,
    color: Colors.slate400,
    marginTop: 2,
  },
  lockBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  lockBtnText: {
    fontFamily: FontFamilies.sansSemiBold,
    fontSize: 12,
    color: Colors.white,
  },
  bodyScroll: {
    flexGrow: 0,
  },
  bodyContent: {
    padding: 18,
    gap: 24,
  },
  bodyContentSm: {
    padding: 28,
  },
  banner: {
    borderRadius: 12,
    backgroundColor: Colors.alabaster,
    borderWidth: 1,
    borderColor: Colors.hairline,
    padding: 16,
    gap: 12,
  },
  bannerSm: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bannerInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    flex: 1,
  },
  bannerText: {
    fontFamily: FontFamilies.sans,
    fontSize: 12,
    lineHeight: 18,
    color: Colors.slateMuted,
    flex: 1,
  },
  boldInk: {
    fontFamily: FontFamilies.sansSemiBold,
    color: Colors.ink,
  },
  kbd: {
    fontFamily: FontFamilies.mono,
    color: Colors.ink,
    backgroundColor: Colors.white,
  },
  backupActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  backupBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.hairline,
  },
  backupBtnText: {
    fontFamily: FontFamilies.sansSemiBold,
    fontSize: 12,
    color: Colors.ink,
  },
  formSection: {
    gap: 16,
  },
  formHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.hairline,
  },
  formHeading: {
    fontFamily: FontFamilies.displayBold,
    fontSize: 16,
    color: Colors.ink,
  },
  formStorageHint: {
    fontFamily: FontFamilies.sans,
    fontSize: 12,
    color: Colors.slateMuted,
  },
  twoCol: {
    flexDirection: 'column',
    gap: 14,
  },
  twoColRow: {
    flexDirection: 'row',
    gap: 14,
  },
  halfCol: {
    flex: 1,
  },
  fieldLabel: {
    fontFamily: FontFamilies.sansSemiBold,
    fontSize: 11,
    letterSpacing: 0.8,
    color: Colors.slateMuted,
    marginBottom: 6,
  },
  input: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: Colors.alabaster,
    borderWidth: 1,
    borderColor: Colors.hairline,
    fontFamily: FontFamilies.sans,
    fontSize: 14,
    color: Colors.ink,
  },
  inputWhite: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 8,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.hairline,
    fontFamily: FontFamilies.sans,
    fontSize: 12.5,
    color: Colors.ink,
  },
  textArea: {
    minHeight: 84,
  },
  selectBtn: {
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 12,
    backgroundColor: Colors.alabaster,
    borderWidth: 1,
    borderColor: Colors.hairline,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  selectBtnText: {
    fontFamily: FontFamilies.sans,
    fontSize: 14,
    color: Colors.ink,
    flex: 1,
  },
  mediaUploadBox: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: Colors.alabaster,
    borderWidth: 1,
    borderColor: Colors.hairline,
    gap: 14,
  },
  uploadLabel: {
    fontFamily: FontFamilies.sansSemiBold,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    color: Colors.ink,
    marginBottom: 6,
  },
  pickerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.hairline,
    alignSelf: 'flex-start',
  },
  pickerBtnText: {
    fontFamily: FontFamilies.sansSemiBold,
    fontSize: 12.5,
    color: Colors.ink,
  },
  uploadStatus: {
    fontFamily: FontFamilies.sans,
    fontSize: 11,
    color: Colors.slateMuted,
    marginTop: 6,
  },
  publishRow: {
    alignItems: 'flex-end',
  },
  publishBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: Colors.royal,
  },
  publishBtnText: {
    fontFamily: FontFamilies.sansSemiBold,
    fontSize: 14,
    color: Colors.white,
  },
  ledgerSection: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.hairline,
    gap: 12,
  },
  ledgerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ledgerHeading: {
    fontFamily: FontFamilies.displayBold,
    fontSize: 16,
    color: Colors.ink,
  },
  restoreText: {
    fontFamily: FontFamilies.sansSemiBold,
    fontSize: 12,
    color: Colors.slateMuted,
  },
  ledgerList: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.hairline,
    backgroundColor: Colors.alabaster,
    overflow: 'hidden',
  },
  ledgerItem: {
    padding: 14,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  ledgerItemBorder: {
    borderTopWidth: 1,
    borderTopColor: Colors.hairline,
  },
  ledgerItemMeta: {
    flex: 1,
  },
  ledgerBadges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  catBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: Colors.royalTint,
  },
  catBadgeText: {
    fontFamily: FontFamilies.sansBold,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    color: Colors.royal,
  },
  mediaTypeLabel: {
    fontFamily: FontFamilies.sansMedium,
    fontSize: 10.5,
    color: Colors.slateMuted,
  },
  itemTitle: {
    fontFamily: FontFamilies.displayBold,
    fontSize: 14,
    color: Colors.ink,
    marginTop: 4,
  },
  itemSub: {
    fontFamily: FontFamilies.sans,
    fontSize: 12,
    color: Colors.slateMuted,
  },
  deleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: Colors.alabaster,
    borderWidth: 1,
    borderColor: Colors.hairline,
  },
  deleteBtnText: {
    fontFamily: FontFamilies.sansSemiBold,
    fontSize: 12,
    color: Colors.slateMuted,
  },
});
