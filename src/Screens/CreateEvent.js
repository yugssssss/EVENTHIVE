import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  ScrollView,
  Image,
  KeyboardAvoidingView,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { launchImageLibrary } from 'react-native-image-picker';
import { supabase } from '../Lib/supabaseClient';
import RNFetchBlob from 'rn-fetch-blob';
import { useNavigation } from '@react-navigation/native';
import { Buffer } from 'buffer';
if (!global.Buffer) {
  global.Buffer = Buffer;
}


export default function CreateEvent() {
  const [eventName, setEventName] = useState('');
  const [organiserName, setOrganiserName] = useState('');
  const [organiserPhone, setOrganiserPhone] = useState('');
  const [eventDate, setEventDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [eventFrom, setEventFrom] = useState(new Date());
  const [eventTo, setEventTo] = useState(new Date());
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);
  const [venue, setVenue] = useState('');
  const [registrationLink, setRegistrationLink] = useState('');
  const [eventDetails, setEventDetails] = useState('');
  const [bannerUri, setBannerUri] = useState(null);

  const navigation = useNavigation();
  
  const pickImage = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      quality: 0.8,
    });
    if (!result.didCancel && result.assets && result.assets.length > 0) {
      setBannerUri(result.assets[0].uri);
    }
  };

const handleCreateEvent = async () => {
  try {
    let bannerUrl = null;

    if (bannerUri) {
      const filePath = bannerUri.replace('file://', '');
      const fileData = await RNFetchBlob.fs.readFile(filePath, 'base64');
      const binaryData = Buffer.from(fileData, 'base64');

      const fileUploadPath = `public/${Date.now()}-${Math.random()}.jpg`;


      const { error: uploadError } = await supabase.storage
        .from('event-banners')
        .upload(fileUploadPath, binaryData, {
          contentType: 'image/jpeg',
          upsert: true,
        });

      if (uploadError) {
       
        return;
      }

      const { data } = supabase.storage
        .from('event-banners')
        .getPublicUrl(fileUploadPath);

      bannerUrl = data.publicUrl;
    }

    const { error: insertError } = await supabase.from('events').insert([
      {
        event_name: eventName,
        event_organiser: organiserName,
        organiser_number: Number(organiserPhone),
        event_date: eventDate.toISOString().split('T')[0],
        event_from: eventFrom.toTimeString().split(' ')[0],
        event_to: eventTo.toTimeString().split(' ')[0],
        event_venue: venue,
        event_registration: registrationLink || null,
        event_details: eventDetails,
        event_banner: bannerUrl,
      },
    ]);

    if (insertError) {
      console.error('Insert Error:', insertError);
    } else {
      alert('Event created successfully!');
      navigation.goBack();
    }
  } catch (err) {
    console.error('Error creating event:', err);
  }
};



  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#000' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Create Event</Text>

        <TextInput
          style={styles.input}
          placeholder="Event Name"
          placeholderTextColor="#6c757d"
          value={eventName}
          onChangeText={setEventName}
        />
        <TextInput
          style={styles.input}
          placeholder="Organiser Name"
          placeholderTextColor="#6c757d"
          value={organiserName}
          onChangeText={setOrganiserName}
        />
        <TextInput
          style={styles.input}
          placeholder="Organiser Phone Number"
          placeholderTextColor="#6c757d"
          keyboardType="phone-pad"
          value={organiserPhone}
          onChangeText={setOrganiserPhone}
        />

        <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.pickerButton}>
          <Text style={styles.pickerText}>Event Date: {eventDate.toDateString()}</Text>
        </TouchableOpacity>
        {showDatePicker && (
          <DateTimePicker
            value={eventDate}
            mode="date"
            display="default"
            onChange={(event, date) => {
              setShowDatePicker(false);
              if (date) setEventDate(date);
            }}
          />
        )}

        <TouchableOpacity onPress={() => setShowFromPicker(true)} style={styles.pickerButton}>
          <Text style={styles.pickerText}>Event From: {eventFrom.toLocaleTimeString()}</Text>
        </TouchableOpacity>
        {showFromPicker && (
          <DateTimePicker
            value={eventFrom}
            mode="time"
            display="default"
            onChange={(event, date) => {
              setShowFromPicker(false);
              if (date) setEventFrom(date);
            }}
          />
        )}

        <TouchableOpacity onPress={() => setShowToPicker(true)} style={styles.pickerButton}>
          <Text style={styles.pickerText}>Event To: {eventTo.toLocaleTimeString()}</Text>
        </TouchableOpacity>
        {showToPicker && (
          <DateTimePicker
            value={eventTo}
            mode="time"
            display="default"
            onChange={(event, date) => {
              setShowToPicker(false);
              if (date) setEventTo(date);
            }}
          />
        )}

        <TextInput
          style={styles.input}
          placeholder="Venue"
          placeholderTextColor="#6c757d"
          value={venue}
          onChangeText={setVenue}
        />

        <TextInput
          style={styles.input}
          placeholder="Registration Link (Optional)"
          placeholderTextColor="#6c757d"
          value={registrationLink}
          onChangeText={setRegistrationLink}
        />

        <TextInput
          style={[styles.input, { height: 100 }]}
          placeholder="Event Details"
          placeholderTextColor="#6c757d"
          value={eventDetails}
          onChangeText={setEventDetails}
          multiline
        />

        <TouchableOpacity onPress={pickImage} style={styles.uploadBtn}>
          <Text style={styles.uploadText}>
            {bannerUri ? 'Change Banner Image' : 'Upload Event Banner'}
          </Text>
        </TouchableOpacity>

        {bannerUri && <Image source={{ uri: bannerUri }} style={styles.bannerImage} />}

       <TouchableOpacity style={styles.submitBtn} onPress={handleCreateEvent}>
  <Text style={styles.submitText}>Create Event</Text>
</TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 80,
    backgroundColor:'white'
  },
  heading: {
    fontSize: 28,
    color: 'black',
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#dee2e6',
    color: '#000',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  pickerButton: {
    backgroundColor: '#dee2e6',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  pickerText: {
    color: '#000',
    fontSize: 16,
  },
  uploadBtn: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  uploadText: {
    color: '#000',
    fontSize: 16,
  },
  bannerImage: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginBottom: 20,
  },
  submitBtn: {
    backgroundColor: '#3D5AFE',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  submitText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
