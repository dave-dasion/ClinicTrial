import { NavStatelessComponent } from "interfaces";
import React, { useEffect, useState } from "react";
import { View, TouchableOpacity, Image, StyleSheet, Text, SafeAreaView, Alert, useWindowDimensions, Dimensions, Platform, Linking } from "react-native";
import { Checkbox } from "react-native-paper";
import navigationOptions from "./HomeScreen.navigationOptions";
import { ImagesAssets } from "constant";
import { Colors, Font } from "style";
import { navigate } from "navigation";
import { useNavigation } from "@react-navigation/native";
import { TabBarIcon } from "components";
import axios from "axios";
import { StatusBar } from "expo-status-bar";
import { t } from "i18n-js";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as WebBrowser from "expo-web-browser";
import { Ionicons } from "@expo/vector-icons";



let { width, height } = Dimensions.get('window');
const HomeScreen: NavStatelessComponent = () => {
  const navigation = useNavigation();
  const [sound, setSound] = useState(null);
  const [recording, setRecording] = useState(null);
  const [hasPermission, setHasPermission] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [token, setToken] = useState(null);
  const [isAdmin, setIsAdmin] = useState(null);


  useEffect(() => {
    const retrieveToken = async () => {
      try {
        const storedToken = await AsyncStorage.getItem('REFRESH_TOKEN');
        const value = await AsyncStorage.getItem('isAdmin');
        setIsAdmin(JSON.parse(value));
        if (storedToken) {
          setToken(storedToken);  
        } else {
          console.log('No token found');
        }
      } catch (error) {
        console.error('Error retrieving token:', error);
      }
    };

    retrieveToken();
  }, []);;

  const handlePress = (tab) => {
    console.log(`${tab} pressed`);
    // navigator.openLogin();
    navigation.navigate(tab)
  };

  // useEffect(() => {
  //   const getPermissions = async () => {
  //     try {
  //       const { status } = await Audio.requestPermissionsAsync();
  //       console.log("status", status);
  //       setHasPermission(status === 'granted');
  //     } catch (error) {
  //       console.error('Permission error:', error);
  //       setHasPermission(false);
  //     }
  //   };

  //   getPermissions();
  // }, []);


  const openHomeScreen=()=>{
    if(token){
      navigation.reset({
        index: 0,
        routes: [{ name: 'BottomTab' }],
      });
      
    }else{
      navigation.navigate('LoginScreen')
    }
  }
  const playSound = async () => {
    // if (sound) {
    //   try {
    //     const { sound: playbackSound } = await Audio.Sound.createAsync(
    //       { uri: sound },
    //       { shouldPlay: true }
    //     );
    //     setIsPlaying(true); // Mark sound as playing

    //     await playbackSound.playAsync();

    //     // Release the playback sound after playing
    //     playbackSound.setOnPlaybackStatusUpdate(async (status) => {
    //       if (status.didJustFinish) {
    //         await playbackSound.unloadAsync(); // Clean up after playback
    //         setIsPlaying(false); // Mark sound as stopped
    //       }
    //     });
    //     setIsPlaying(false);
    //   } catch (error) {
    //     console.error('Error playing sound:', error);
    //   }
    // }
  };

  return (
    <>
      <View style={{ flex: 1, height: height, backgroundColor: Colors.white }}>
        {/* <StatusBar style="dark" /> */}
        <Image style={styles.splashImg} source={require('../../../assets/images/clinicalTrial.png')} />
        <View style={styles.headerContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image style={{ height: 25, width: 25,tintColor:Colors.white }} source={require('../../../assets/images/back.png')} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Clinical Trial Support – Daily Check & Care</Text>
        </View>
        {/* <View style={styles.firstView}>
          <Text style={styles.brainText}>{'ElderCare'}</Text>
        </View> */}
        <View style={styles.PlayRowView}>
          <TouchableOpacity style={[styles.circleView]} activeOpacity={0.9}
            // onPressIn={startRecording}
            // onPressOut={stopRecording}
            onPress={()=>{
              token == null ? navigation.navigate('LoginScreen'):
              navigation.navigate('Recoder')
            }}

          >
            <Image style={styles.microphoneIcon} source={isRecording ? require('../../../assets/images/microphone.png') : require('../../../assets/images/mike.png')} />
          </TouchableOpacity>
          {sound && (
            <TouchableOpacity onPress={playSound}>
              {isPlaying ?
                <Image style={styles.playIcon} source={require('../../../assets/images/pause.png')} /> :
                <Image style={styles.playIcon} source={require('../../../assets/images/play.png')} />
              }
            </TouchableOpacity>
          )}
        </View>

        {/* <Image style={styles.nmfImage} source={require('../../../assets/images/logos/nmf.png')} /> */}

        {/* <TouchableOpacity
          style={styles.texTeamContain1}
          onPress={() => {
            Linking.openURL(`tel:${911}`)
          }}
        >
          <Text style={styles.texTeam}>{"Call 911"}</Text>
        </TouchableOpacity> */}

        <TouchableOpacity
          style={styles.texTeamContain1}
          onPress={() => {
            navigation.navigate("VoiceChat")
          }}
        >
          <Text style={styles.texTeam}>{"Talk to Study Assistant"}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.texTeamContain}
          onPress={() => navigation.navigate("TeamScreen")}
        >
          <Text style={styles.texTeam}>{"Study Team"}</Text>
        </TouchableOpacity>

        <View style={styles.container}>
          {tabs.map((tab) => (
                  <TouchableOpacity
                    key={tab.name}
                    style={styles.button}
                    onPress={() => openHomeScreen()}
                  >
                    <Ionicons name={tab.icon} size={25} color={'gray'} />
                    <Text style={styles.label}>{tab.name}</Text>
                  </TouchableOpacity>
                ))}
        </View>
      </View>
    </> 
  );
};


const tabs = [
  { name: 'Trial Tasks', icon: 'list' },
  { name: 'Study Results', icon: 'stats-chart' },
  { name: 'My Condition', icon: 'heart' },
  { name: 'Care Plan', icon: 'calendar' },
  { name: 'Setting', icon: 'settings' },
];

const styles = StyleSheet.create({
  texTeam: {
    fontSize: 17,
    fontWeight: "700",
    padding: 10,
    // marginLeft: 10,
    color: Colors.white,
  },
  texTeamContain1: {
    // bottom:10,
    
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    width: "50%",
    left:'2%',
    position: "absolute",
    bottom: "10%",
    backgroundColor: Colors.AppColor,
    borderRadius: 10,
  },
  texTeamContain2: {
    // bottom:10,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    width: "30%",
    // left:'2%',
    position: "absolute",
    bottom: "10%",
    backgroundColor: Colors.AppColor,
    borderRadius: 10,
  },
  texTeamContain: {
    // bottom:10,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    width: "30%",
    right:'2%',
    position: "absolute",
    bottom: "10%",
    backgroundColor: Colors.AppColor,
    borderRadius: 10,
  },
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    // alignItems: "center",
    paddingTop:'3%',
    height: 90,
    backgroundColor: "#fff",
    elevation: 5,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding:5
  },
  button: {
    flex: 1,
    alignItems: "center",
  },
  icon: {
    width: 30,
    height: 30,
    resizeMode:'contain'
  },
  label: {
    fontSize: 10,
    color: '#000',
    marginTop:3
  },
  firstView: {
    height: 55,
    width: '100%',
    backgroundColor: Colors.AppColor,
    justifyContent: "center",
    alignItems: 'center',
    marginTop: Platform.OS == 'ios' ? 11 : 40,
  },
  brainText: {
    fontSize: 35,
    color: Colors.black,
    fontFamily: Font.FontWeight.Bold,
  },
  nmfImage: {
    height: 80,
    width: 250,
    resizeMode: 'cover',
    tintColor: Colors.white,
    alignSelf: 'center',
    position:'absolute',
    bottom: 170,
     // iOS shadow
     shadowColor: Colors.black, // Gray shadow color
     shadowOffset: { width: 10, height: 10 }, // Shadow direction
     shadowOpacity: 1, // Opacity of shadow
     shadowRadius: 20, // Blur radius of the shadow
     // Android shadow
     elevation: 8, // Height of the shadow on Android
  },
  splashImg: {
    height: '85%',
    // width:180,
    resizeMode: 'contain',
    // tintColor:Colors.white ,
    alignSelf: 'center',
    position: 'absolute',
    bottom: 70
  },
  PlayRowView: {
    flexDirection: "row",
    // marginTop: '85%',
    // marginLeft:'65%',
    alignSelf: 'center',
    position:'absolute',
    // top:'54%',
    right:0,
    bottom: '18%',
    left:'35%',

    // backgroundColor:'red'
  },
  playIcon: {
    height: 30,
    width: 30,
    resizeMode: 'contain',
    tintColor: Colors.white,
  },
  circleView: {
    height: 130,
    width: 130,
    borderRadius: 130/2,
    // iOS shadow
    shadowColor: Colors.black, // Gray shadow color
    shadowOffset: { width: 10, height: 10 }, // Shadow direction
    shadowOpacity: 0.5, // Opacity of shadow
    shadowRadius: 20, // Blur radius of the shadow
    // Android shadow
    backgroundColor: Colors.AppColor,
    // marginTop: '-15%',
    justifyContent: "center",
    alignItems: 'center',
    
  },
  microphoneIcon: {
    height: 100,
    width: 100,
    resizeMode: 'contain',
    tintColor:Colors.white
  },
  headerContainer: {
    // flexDirection: "row",
    alignItems: "center",
    // justifyContent: 'space-between',
    // marginBottom: 20,
    
    width: '100%',
    height:50,
    backgroundColor:'white',
    marginTop: Platform.OS == 'ios' ? 50 : 10,

    // position: 'absolute', top: '5%'
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "700",
    // marginLeft: 10,
    color :Colors.black,
    // backgroundColor:"red",
    textAlign:'center',
    bottom:10,    
  },

});

HomeScreen.navigationOptions = navigationOptions();

export default HomeScreen;
