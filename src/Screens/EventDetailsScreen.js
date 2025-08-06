import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Linking,
  Dimensions,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import moment from 'moment';

const { height } = Dimensions.get('window');

const EventDetailsScreen = ({ route, navigation }) => {
  const { event } = route.params;

 const openLink = async (url) => {
  try {
    

    await Linking.openURL(url);
    
  } catch (error) {
    console.log("Error opening URL:", error);
    Alert.alert("Error", error.message);
  }
};

  const formattedDate = moment(event.event_date).format('MMMM DD, YYYY');
  const formattedTime = `${event.event_from} - ${event.event_to}`;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: event.event_banner }} style={styles.banner} />

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Icon name="arrow-back" size={26} color="#fff" />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.title}>{event.event_name}</Text>

        <Text style={styles.subText}>
          {formattedDate} • {formattedTime}
        </Text>

        <View style={styles.infoGroup}>
          <Text style={styles.label}>Organiser:</Text>
          <Text style={styles.value}>{event.event_organiser}</Text>
        </View>

        <View style={styles.infoGroup}>
          <Text style={styles.label}>Contact Number:</Text>
          <Text style={styles.value}>{event.organiser_number}</Text>
        </View>

        <View style={styles.infoGroup}>
          <Text style={styles.label}>Venue:</Text>
          <Text style={styles.value}>{event.event_venue}</Text>
        </View>

        {event.event_registration && (
          <TouchableOpacity onPress={() => openLink(event.event_registration)}>
            <Text style={styles.linkText}>🔗 Tap here to Register</Text>
          </TouchableOpacity>
        )}

        {
          event.event_details && (
             <View style={{backgroundColor:'#e5e5e5',padding:10,borderRadius:10,alignItems:'center',gap:10}}>

        <Text style={styles.sectionTitle}>About the Event</Text>
        <Text style={styles.details}>{event.event_details}</Text>
        </View>
          )
        }
       
      </View>
    </ScrollView>
  );
};

export default EventDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  banner: {
    width: '100%',
    height: height * 0.5,
    resizeMode: 'cover',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 16,
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 8,
    borderRadius: 20,
    zIndex: 10,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#000',
    marginBottom: 4,
  },
  subText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  infoGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  value: {
    fontSize: 16,
    color: '#111',
    marginTop: 2,
  },
  linkText: {
    fontSize: 16,
    color: '#1e90ff',
    marginVertical: 16,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 24,
    marginBottom: 20,
    color: '#000',
    
  },
  details: {
    fontSize: 16,
    lineHeight: 24,
    color: '#000',
  },
});
