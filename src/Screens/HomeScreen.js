import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import moment from 'moment';
import { supabase } from '../Lib/supabaseClient';
import Entypo from 'react-native-vector-icons/Entypo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { useLikeStore } from '../store/likestore';
const HomeScreen = ({ user }) => {
  
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [likedEvents, setLikedEvents] = useState([]);
  const [userid, setuserid] = useState()
  const navigation= useNavigation()
  useEffect(() => {
    fetchEvents();
    
  }, []);
  
 
          
useEffect(() => {
  const fetchUser = async () => {
    const user = await getCurrentUser();
    if (user) {
      
      const userdata= await getUserInfo(user.email)
      
      await storeUserInfo(userdata) ;
      
    } 
  };
  
  fetchUser();
}, []);


const storeUserInfo = async (userInfo) => {
  try {
    const jsonValue = JSON.stringify(userInfo);
    await AsyncStorage.setItem('@user_info', jsonValue);
  } catch (e) {
    console.error('Error storing user info:', e);
  }
};



const getCurrentUser = async () => {
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error) {
    console.error('Error getting user:', error.message);
    return null;
  }
  
  
  
  return user;
};



const getUserInfo = async (user_email) => {
  const { data, error } = await supabase
  .from('users') // or 'profiles' depending on your table name
  .select('*')
  .eq('email', user_email)
  .single(); // since you're fetching one user
  
  if (error) {
    return null;
  }
  
  return data;
};


const fetchEvents = async () => {
  const { data, error } = await supabase.from('events').select('*');
  
    if (!error && data) {
      const today = moment();
      const upcomingEvents = data.filter(event =>
        moment(event.event_date).isSameOrAfter(today, 'day')
      );
      setEvents(upcomingEvents);
      setFilteredEvents(upcomingEvents);
      
    }
  };
  
  // const toggleLike = async (eventId) => {
    //   let updatedLikes = [];
    
    //   if (likedEvents.includes(eventId)) {
      //     updatedLikes = likedEvents.filter(id => id !== eventId);
      //   } else {
        //     updatedLikes = [...likedEvents, eventId];
        //   }
        
        //   setLikedEvents(updatedLikes);
        //   await AsyncStorage.setItem('likedEvents', JSON.stringify(updatedLikes));
        // };
        
        
        const handleSearch = (text) => {
          setSearchQuery(text);
          const filtered = events.filter(event =>
            event.event_name.toLowerCase().includes(text.toLowerCase())
          );
          setFilteredEvents(filtered);
  };
  
  
  
        
        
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
  // const isLiked = likedEvents.includes(item.id);

  return (
    <Pressable style={styles.card} onPress={() => navigation.navigate('EventDetails', { event: item })}>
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
    </Pressable>
  );
};

return (
  <>
    {filteredEvents.length === 0 ? (
      // Show loader when data not yet loaded
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    ) : (
      // Show FlatList when data is available
      <FlatList
        data={filteredEvents}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderEventCard}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.container}>
            <View style={{ marginBottom: 20, flexDirection: 'row', justifyContent: 'space-between' }}>
              <View>
                <Text style={{ fontSize: 27, fontWeight: '800', color: '#000' }}>Mru-EventHive</Text>
                <Text style={{ fontSize: 15, fontWeight: '600', color: '#000' }}>
                  Check All the events in university
                </Text>
              </View>
              <Image
                source={require('../assets/logo.jpeg')}
                style={{ height: 70, width: 70, borderRadius: 35 }}
              />
            </View>

            <TextInput
              placeholder="Search events..."
              placeholderTextColor="#aaa"
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={handleSearch}
            />
          </View>
        }
      />
    )}
  </>
);


};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    
    paddingTop: 30,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
    color: '#000',
  },
  searchInput: {
    height: 48,
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 20,
    color: '#000',
  },
  list: {
    paddingBottom: 20,
    paddingHorizontal:20,
    backgroundColor:'white'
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
