import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Pressable,
  TouchableOpacity,
  
} from 'react-native';
import moment from 'moment';
import { useLikeStore } from '../store/likestore';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import LottieView from 'lottie-react-native';

const LikedEventsScreen = () => {
  // const [likedEvents, setLikedEvents] = useState([]);
  // const [allEvents, setAllEvents] = useState([]);
   const navigation = useNavigation();
  // useEffect(() => {
  //   fetchAllEvents();
  //   loadLikedEvents();
  // }, []);

  // const loadLikedEvents = async () => {
  //   const stored = await AsyncStorage.getItem('likedEvents');
  //   if (stored) {
  //     setLikedEvents(JSON.parse(stored));
  //   }
  // };

  // const fetchAllEvents = async () => {
  //   const { data, error } = await supabase.from('events').select('*');
  //   if (!error && data) {
  //     setAllEvents(data);
  //   }
  // };

  // const getFilteredEvents = () => {
  //   return allEvents.filter(event => likedEvents.includes(event.id));
  // };

  const { likedEvent, likeEvent, unlikeEvent } =  useLikeStore();

  
  const renderEventCard = ({ item }) => {

     const isLiked = likedEvent.some(e => e.id === item.id);
          
          const toggleLike = () => {
            
            if (isLiked) {
        unlikeEvent(item.id); // remove from likedEvents
      } else {
        likeEvent(item); // add to likedEvents
      }
    };

    return(

   <Pressable onPress={() => navigation.navigate('EventDetails', { event: item })}>

    <View style={styles.card}>
      <Image source={{ uri: item.event_banner }} style={styles.image} />
       <TouchableOpacity
              style={styles.heartIcon}
              onPress={toggleLike}
            >
              <Icon
                name={isLiked ? 'heart' : 'heart-outline'}
                size={24}
                color={isLiked ? 'red' : 'white'}
              />
            </TouchableOpacity>
      <View style={styles.cardContent}>
        <Text style={styles.eventName}>{item.event_name}</Text>
        <Text style={styles.eventDate}>
          {moment(item.event_date).format('MMM DD, YYYY')}
        </Text>
        <Text style={styles.organiser}>By {item.event_organiser}</Text>
      </View>
    </View>
    </Pressable>
    )
     
  };

  return (
    <View style={styles.container}>
      <View style={{flexDirection:'row' , alignItems:'center' }}>
      <Text style={styles.heading}>Liked Events</Text>
       <LottieView 
              source={require('../assets/like.json')} 
              autoPlay 
              loop 
              style={styles.lottie} 
            />

      </View>
      <FlatList
        data={likedEvent}
        keyExtractor={item => item.id.toString()}
        renderItem={renderEventCard}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={
          <Text style={styles.noEvents}>No liked events yet.</Text>
        }
      />
    </View>
  );
};

export default LikedEventsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 50,
  },
   lottie: {
    width: 50,
    height: 50,
    marginBottom:15,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
    color: '#000',
  },
  card: {
    backgroundColor: '#1e1e1e',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
    elevation: 4,
  },
  image: {
    height: 180,
    width: '100%',
    resizeMode: 'cover',
  },
  cardContent: {
    padding: 12,
  },
  eventName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  eventDate: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 4,
  },
  organiser: {
    fontSize: 13,
    color: '#888',
    marginTop: 4,
  },
  noEvents: {
    fontSize: 16,
    color: '#777',
    textAlign: 'center',
    marginTop: 50,
  },
  heartIcon: {
  position: 'absolute',
  top: 10,
  right: 10,
  zIndex: 1,
  padding: 6,
  backgroundColor: 'rgba(0,0,0,0.5)',
  borderRadius: 20,
},
});
