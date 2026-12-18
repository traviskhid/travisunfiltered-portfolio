import React, { useMemo, useState } from 'react';
import {
  Linking,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { FontAwesome6 } from '@expo/vector-icons';
import { Breakpoints, Colors, FontFamilies, MaxContentWidth } from '../theme/tokens';
import { WorkCategory } from '../types/portfolio';
import { SelectModal, SelectOption } from './SelectModal';

interface ContactSectionProps {
  onShowToast: (title: string, message: string) => void;
}

const SERVICE_OPTIONS: SelectOption<WorkCategory>[] = [
  {
    value: 'Software & Apps',
    label: 'Software & Apps (Swift, Flutter, React Native, Web)',
  },
  {
    value: 'Design & Branding',
    label: 'Design & Branding (Logos, Figma UI, Photoshop, Blender 3D)',
  },
  {
    value: 'Images & Photography',
    label: 'Images & Photography (Studio Portraits, Brand & Event Shoots)',
  },
  {
    value: 'Videos & Reels',
    label: 'Videos & Reels (Commercial Videography, Entertainment Features & CapCut Edits)',
  },
];

const TIME_SLOT_OPTIONS: SelectOption<string>[] = [
  { value: '09:00 AM – 10:30 AM', label: '09:00 AM – 10:30 AM (Morning Session)' },
  { value: '11:30 AM – 01:00 PM', label: '11:30 AM – 01:00 PM (Midday Session)' },
  { value: '02:30 PM – 04:00 PM', label: '02:30 PM – 04:00 PM (Afternoon Session)' },
  { value: '04:30 PM – 06:00 PM', label: '04:30 PM – 06:00 PM (Late Afternoon Session)' },
];

export const ContactSection: React.FC<ContactSectionProps> = ({ onShowToast }) => {
  const { width } = useWindowDimensions();
  const isSm = width >= Breakpoints.sm;
  const isLg = width >= Breakpoints.lg;

  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);

  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [serviceType, setServiceType] = useState<WorkCategory>('Software & Apps');
  const [preferredDate, setPreferredDate] = useState(todayIso);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOT_OPTIONS[0].value);
  const [projectBrief, setProjectBrief] = useState('');
  const [policyAgreed, setPolicyAgreed] = useState(false);

  const [servicePickerOpen, setServicePickerOpen] = useState(false);
  const [slotPickerOpen, setSlotPickerOpen] = useState(false);

  const copyEmail = async () => {
    await Clipboard.setStringAsync('ghlitzfc@gmail.com');
    onShowToast('Email Copied', 'ghlitzfc@gmail.com copied to your clipboard.');
  };

  const getSummary = () => ({
    name: clientName.trim() || 'Prospective Client',
    contact: clientContact.trim() || 'Not specified',
    service: serviceType,
    date: preferredDate.trim() || 'Flexible Date',
    slot: timeSlot,
    brief: projectBrief.trim() || 'Project consultation inquiry.',
  });

  const handleSubmit = () => {
    if (!clientName.trim() || !clientContact.trim() || !projectBrief.trim()) {
      onShowToast(
        'Missing Required Fields',
        'Please enter your name/company, contact info, and project scope.'
      );
      return;
    }
    if (!policyAgreed) {
      onShowToast(
        'Policy Acknowledgement Required',
        'Please acknowledge the Studio & Appointment Punctuality Policy before submitting.'
      );
      return;
    }
    const data = getSummary();
    onShowToast(
      'Booking Request Submitted',
      `Thank you, ${data.name}. Your ${data.service} session for ${data.date} (${data.slot}) has been recorded.`
    );
    setClientName('');
    setClientContact('');
    setProjectBrief('');
    setPreferredDate(todayIso);
    setPolicyAgreed(false);
  };

  const handleWhatsAppBooking = () => {
    const d = getSummary();
    const msg = encodeURIComponent(
      `Hello Angelo (TravisUnfiltered),\n\nI would like to book a project / consultation:\n• Name/Company: ${d.name}\n• Contact: ${d.contact}\n• Service: ${d.service}\n• Preferred Date: ${d.date}\n• Time Slot: ${d.slot}\n• Brief: ${d.brief}\n\n(Acknowledging the studio punctuality policy.)`
    );
    Linking.openURL(`https://wa.me/233591100023?text=${msg}`);
  };

  const handleEmailBooking = () => {
    const d = getSummary();
    const subject = encodeURIComponent(`Project Inquiry: ${d.service} — ${d.name}`);
    const body = encodeURIComponent(
      `Hello Angelo,\n\nName/Company: ${d.name}\nContact: ${d.contact}\nService: ${d.service}\nPreferred Date: ${d.date}\nTime Slot: ${d.slot}\n\nProject Scope:\n${d.brief}\n\nBest regards,\n${d.name}`
    );
    Linking.openURL(`mailto:ghlitzfc@gmail.com?subject=${subject}&body=${body}`);
  };

  const selectedServiceLabel =
    SERVICE_OPTIONS.find((o) => o.value === serviceType)?.label || serviceType;
  const selectedSlotLabel =
    TIME_SLOT_OPTIONS.find((o) => o.value === timeSlot)?.label || timeSlot;

  return (
    <View style={[styles.section, isSm && styles.sectionSm]}>
      <View style={[styles.container, isSm && styles.containerSm]}>
        <View style={styles.headerBlock}>
          <Text style={styles.eyebrow}>PROJECT &amp; STUDIO BOOKING</Text>
          <Text style={[styles.title, isSm && styles.titleSm]}>
            Start a Project or Book a Session
          </Text>
          <Text style={styles.subtitle}>
            Share your project scope and preferred appointment window below, or reach out
            directly via email or WhatsApp.
          </Text>
        </View>

        <View style={[styles.columns, isLg && styles.columnsLg]}>
          {/* Left Column: Direct Contact & Studio Punctuality Policy */}
          <View style={[styles.leftCol, isLg && styles.leftColLg]}>
            <View style={styles.infoBox}>
              <Text style={styles.boxHeading}>Direct Contact</Text>

              <View style={styles.contactRow}>
                <Text style={styles.contactLabel}>EMAIL</Text>
                <View style={styles.emailActionRow}>
                  <Pressable onPress={() => Linking.openURL('mailto:ghlitzfc@gmail.com')}>
                    <Text style={styles.contactValue}>ghlitzfc@gmail.com</Text>
                  </Pressable>
                  <Pressable
                    onPress={copyEmail}
                    style={({ pressed }) => [
                      styles.copyBtn,
                      pressed && { backgroundColor: Colors.alabaster },
                    ]}
                  >
                    <Text style={styles.copyBtnText}>Copy</Text>
                  </Pressable>
                </View>
              </View>

              <View style={[styles.contactRow, styles.contactRowBorder]}>
                <Text style={styles.contactLabel}>PHONE / WHATSAPP</Text>
                <Pressable onPress={() => Linking.openURL('https://wa.me/233591100023')}>
                  <Text style={styles.contactValue}>+233 59 110 0023</Text>
                </Pressable>
              </View>

              <View style={[styles.contactRow, styles.contactRowBorder]}>
                <Text style={styles.contactLabel}>LOCATION</Text>
                <Text style={styles.contactValue}>
                  Accra, Ghana (Central University — Miotso)
                </Text>
              </View>
            </View>

            {/* Studio & Appointment Punctuality Policy */}
            <View style={styles.infoBox}>
              <Text style={styles.boxHeading}>
                Studio &amp; Appointment Punctuality Policy
              </Text>
              <Text style={styles.policyIntro}>
                All consultations, portrait shoots, and on-location videography slots are
                strictly reserved:
              </Text>
              <View style={styles.policyList}>
                <View style={styles.policyItem}>
                  <Text style={styles.policyDash}>—</Text>
                  <Text style={styles.policyItemText}>
                    <Text style={styles.boldInk}>Time Deduction Policy:</Text> Sessions
                    begin at the confirmed time. Any late arrival minutes are deducted
                    from the booked session duration so subsequent appointments remain
                    unaffected.
                  </Text>
                </View>
                <View style={styles.policyItem}>
                  <Text style={styles.policyDash}>—</Text>
                  <Text style={styles.policyItemText}>
                    <Text style={styles.boldInk}>24-Hour Rescheduling:</Text> Notify via
                    WhatsApp (+233 59 110 0023) at least 24 hours prior to reschedule
                    without forfeiting your slot.
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Right Column: Booking Form */}
          <View style={[styles.rightCol, isLg && styles.rightColLg]}>
            <View style={[styles.formCard, isSm && styles.formCardSm]}>
              <View style={[styles.twoCol, isSm && styles.twoColRow]}>
                <View style={isSm ? styles.halfField : undefined}>
                  <Text style={styles.fieldLabel}>FULL NAME OR COMPANY *</Text>
                  <TextInput
                    value={clientName}
                    onChangeText={setClientName}
                    placeholder="e.g. Kwame Boateng / WROKA Ltd"
                    placeholderTextColor={Colors.slateLight}
                    style={styles.input}
                  />
                </View>

                <View style={isSm ? styles.halfField : undefined}>
                  <Text style={styles.fieldLabel}>EMAIL OR WHATSAPP NUMBER *</Text>
                  <TextInput
                    value={clientContact}
                    onChangeText={setClientContact}
                    placeholder="e.g. +233 24 000 0000 or name@company.com"
                    placeholderTextColor={Colors.slateLight}
                    style={styles.input}
                  />
                </View>
              </View>

              <View>
                <Text style={styles.fieldLabel}>SERVICE CATEGORY *</Text>
                <Pressable
                  onPress={() => setServicePickerOpen(true)}
                  style={styles.selectBtn}
                >
                  <Text style={styles.selectBtnText} numberOfLines={1}>
                    {selectedServiceLabel}
                  </Text>
                  <FontAwesome6 name="chevron-down" size={11} color={Colors.slateMuted} />
                </Pressable>
              </View>

              <View style={[styles.twoCol, isSm && styles.twoColRow]}>
                <View style={isSm ? styles.halfField : undefined}>
                  <Text style={styles.fieldLabel}>PREFERRED DATE (YYYY-MM-DD) *</Text>
                  <TextInput
                    value={preferredDate}
                    onChangeText={setPreferredDate}
                    placeholder={todayIso}
                    placeholderTextColor={Colors.slateLight}
                    style={styles.input}
                  />
                </View>

                <View style={isSm ? styles.halfField : undefined}>
                  <Text style={styles.fieldLabel}>PREFERRED TIME SLOT (GMT) *</Text>
                  <Pressable
                    onPress={() => setSlotPickerOpen(true)}
                    style={styles.selectBtn}
                  >
                    <Text style={styles.selectBtnText} numberOfLines={1}>
                      {selectedSlotLabel}
                    </Text>
                    <FontAwesome6
                      name="chevron-down"
                      size={11}
                      color={Colors.slateMuted}
                    />
                  </Pressable>
                </View>
              </View>

              <View>
                <Text style={styles.fieldLabel}>PROJECT SCOPE &amp; OBJECTIVES *</Text>
                <TextInput
                  value={projectBrief}
                  onChangeText={setProjectBrief}
                  placeholder="Outline your application requirements, brand identity goals, shoot location, or expected timeline..."
                  placeholderTextColor={Colors.slateLight}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                  style={[styles.input, styles.textArea]}
                />
              </View>

              <Pressable
                onPress={() => setPolicyAgreed((prev) => !prev)}
                style={styles.checkboxRow}
              >
                <View style={[styles.checkbox, policyAgreed && styles.checkboxChecked]}>
                  {policyAgreed && (
                    <FontAwesome6 name="check" size={10} color={Colors.white} />
                  )}
                </View>
                <Text style={styles.checkboxLabel}>
                  I acknowledge the{' '}
                  <Text style={styles.boldInk}>
                    Studio &amp; Appointment Punctuality Policy
                  </Text>{' '}
                  (late arrival minutes are deducted from the booked slot; 24-hour notice
                  required to reschedule).
                </Text>
              </Pressable>

              <View style={[styles.btnRow, isSm && styles.btnRowHorizontal]}>
                <Pressable
                  onPress={handleSubmit}
                  style={({ pressed }) => [
                    styles.submitBtn,
                    isSm && { flex: 1 },
                    pressed && { backgroundColor: Colors.charcoal },
                  ]}
                >
                  <Text style={styles.submitBtnText}>Submit Inquiry</Text>
                </Pressable>

                <Pressable
                  onPress={handleWhatsAppBooking}
                  style={({ pressed }) => [
                    styles.altBtn,
                    pressed && { backgroundColor: Colors.alabaster },
                  ]}
                >
                  <FontAwesome6 name="whatsapp" size={14} color={Colors.emerald} />
                  <Text style={styles.altBtnText}>WhatsApp</Text>
                </Pressable>

                <Pressable
                  onPress={handleEmailBooking}
                  style={({ pressed }) => [
                    styles.altBtn,
                    pressed && { backgroundColor: Colors.alabaster },
                  ]}
                >
                  <FontAwesome6 name="envelope" size={13} color={Colors.ink} />
                  <Text style={styles.altBtnText}>Email</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      </View>

      <SelectModal
        visible={servicePickerOpen}
        title="Select Service Category"
        options={SERVICE_OPTIONS}
        selectedValue={serviceType}
        onSelect={setServiceType}
        onClose={() => setServicePickerOpen(false)}
      />

      <SelectModal
        visible={slotPickerOpen}
        title="Select Time Slot (GMT)"
        options={TIME_SLOT_OPTIONS}
        selectedValue={timeSlot}
        onSelect={setTimeSlot}
        onClose={() => setSlotPickerOpen(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    backgroundColor: Colors.paper,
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
  headerBlock: {
    maxWidth: 680,
    marginBottom: 40,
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
    marginTop: 10,
  },
  columns: {
    flexDirection: 'column',
    gap: 28,
  },
  columnsLg: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 40,
  },
  leftCol: {
    gap: 20,
  },
  leftColLg: {
    flex: 5,
  },
  rightCol: {},
  rightColLg: {
    flex: 7,
  },
  infoBox: {
    borderRadius: 8,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.hairline,
    padding: 24,
  },
  boxHeading: {
    fontFamily: FontFamilies.displayBold,
    fontSize: 16.5,
    color: Colors.ink,
    marginBottom: 14,
  },
  contactRow: {
    paddingVertical: 12,
  },
  contactRowBorder: {
    borderTopWidth: 1,
    borderTopColor: Colors.hairline,
  },
  contactLabel: {
    fontFamily: FontFamilies.monoMedium,
    fontSize: 10.5,
    letterSpacing: 0.9,
    color: Colors.slateMuted,
  },
  emailActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 3,
  },
  contactValue: {
    fontFamily: FontFamilies.sansSemiBold,
    fontSize: 14.5,
    color: Colors.ink,
    marginTop: 3,
  },
  copyBtn: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    backgroundColor: Colors.paper,
    borderWidth: 1,
    borderColor: Colors.hairline,
  },
  copyBtnText: {
    fontFamily: FontFamilies.monoMedium,
    fontSize: 11,
    color: Colors.slateMuted,
  },
  policyIntro: {
    fontFamily: FontFamilies.sans,
    fontSize: 13,
    lineHeight: 20,
    color: Colors.slateMuted,
    marginBottom: 12,
  },
  policyList: {
    gap: 10,
  },
  policyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  policyDash: {
    fontFamily: FontFamilies.mono,
    fontSize: 12,
    color: Colors.slateLight,
    marginTop: 1,
  },
  policyItemText: {
    fontFamily: FontFamilies.sans,
    fontSize: 12.5,
    lineHeight: 19,
    color: Colors.slateMuted,
    flex: 1,
  },
  boldInk: {
    fontFamily: FontFamilies.sansSemiBold,
    color: Colors.ink,
  },
  formCard: {
    borderRadius: 8,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.hairline,
    padding: 22,
    gap: 18,
  },
  formCardSm: {
    padding: 32,
  },
  twoCol: {
    flexDirection: 'column',
    gap: 16,
  },
  twoColRow: {
    flexDirection: 'row',
    gap: 16,
  },
  halfField: {
    flex: 1,
  },
  fieldLabel: {
    fontFamily: FontFamilies.monoMedium,
    fontSize: 10.5,
    letterSpacing: 0.8,
    color: Colors.slateMuted,
    marginBottom: 7,
  },
  input: {
    paddingHorizontal: 13,
    paddingVertical: 11,
    borderRadius: 6,
    backgroundColor: Colors.paper,
    borderWidth: 1,
    borderColor: Colors.hairline,
    fontFamily: FontFamilies.sans,
    fontSize: 14,
    color: Colors.ink,
  },
  textArea: {
    minHeight: 100,
  },
  selectBtn: {
    paddingHorizontal: 13,
    paddingVertical: 12,
    borderRadius: 6,
    backgroundColor: Colors.paper,
    borderWidth: 1,
    borderColor: Colors.hairline,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  selectBtnText: {
    fontFamily: FontFamilies.sans,
    fontSize: 14,
    color: Colors.ink,
    flex: 1,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    paddingTop: 2,
  },
  checkbox: {
    width: 17,
    height: 17,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: Colors.slateBorder,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: Colors.ink,
    borderColor: Colors.ink,
  },
  checkboxLabel: {
    fontFamily: FontFamilies.sans,
    fontSize: 12.5,
    lineHeight: 19,
    color: Colors.slateMuted,
    flex: 1,
  },
  btnRow: {
    flexDirection: 'column',
    gap: 10,
    paddingTop: 4,
  },
  btnRowHorizontal: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  submitBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    paddingHorizontal: 22,
    borderRadius: 6,
    backgroundColor: Colors.ink,
  },
  submitBtnText: {
    fontFamily: FontFamilies.sansMedium,
    fontSize: 14,
    color: Colors.white,
  },
  altBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 6,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.slateBorder,
  },
  altBtnText: {
    fontFamily: FontFamilies.sansMedium,
    fontSize: 13.5,
    color: Colors.ink,
  },
});
