import React, { useState, useEffect, useRef } from "react";
import {
  View,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Text,
  Image,
  Alert,
  Dimensions,
  Platform,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  Easing,
} from "react-native-reanimated";
import { Colors } from "style";
import navigationOptions from "./VoiceChat.navigationOptions";

import axios from "axios";
import RNFetchBlob from "rn-fetch-blob";
import Voice from "@react-native-voice/voice";
import Sound from "react-native-sound";
import AsyncStorage from "@react-native-async-storage/async-storage";
import WebSocket from "react-native-websocket";
import RNFS from "react-native-fs";
import { Buffer } from "buffer";
import { ScrollView } from "react-native-gesture-handler";
import { yellow100 } from "react-native-paper/lib/typescript/styles/themes/v2/colors";
import StorageHelper from "utils/StorageHelper";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import * as Application from 'expo-application';
import * as Device from 'expo-device';
import { OPENAI_API_KEY, WEBSOCKET_API_KEY } from "@env";


const messages = [
  { id: "1", type: "sent", time: "10:30 AM" },
  { id: "2", type: "received", time: "10:32 AM" },
  { id: "3", type: "sent", time: "10:35 AM" },
  { id: "4", type: "received", time: "10:37 AM" },
  { id: "5", type: "sent", time: "10:40 AM" },
  { id: "6", type: "received", time: "10:42 AM" },
];

const VoiceMessage = ({ type, time }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <View style={[styles.message, type === "sent" ? styles.sent : styles.received]}>
      <TouchableOpacity onPress={() => setIsPlaying(!isPlaying)}>
        <Ionicons
          name={isPlaying ? "pause" : "play"}
          size={24}
          color={type === "sent" ? "white" : "black"}
        />
      </TouchableOpacity>
      <Image style={styles.musicWave} source={require("../../../assets/images/musicWave.png")} />
      <Text style={type === "sent" ? styles.time1 : styles.time}>{time}</Text>
    </View>
  );
};
let soundInstance = null;

const VoiceChat = () => {
  const scale = useSharedValue(1);
  ``;
  const opacity = useSharedValue(1);
  const [recognizedText, setRecognizedText] = useState("");

  const [speakText, setSpeakText] = useState("");

  const [chatResponse, setChatResponse] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isWaiting, setIsWaiting] = useState(false);

  // Ref to hold the 3-second timer
  const timerRef = useRef(null);
  // Key to store messages in AsyncStorage
  const CHAT_STORAGE_KEY = "chat_messages";
  const wsRef = useRef(null);
  const [status, setStatus] = useState("Connecting....");
  const [WS_URL, setWS_URL] = useState("");
  const [audioMessages, setAudioMessages] = useState([]); // Store audio responses
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [soundInstanceState, setSoundInstanceState] = useState(false);


  useEffect(() => {
    let timer;
    if (isRunning) {
      timer = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning]);

  const formatTime = (secs) => {
    const minutes = Math.floor(secs / 60);
    const remainingSeconds = secs % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  };


  useEffect(() => {
    setWebSocketURL();
    Voice.onSpeechResults = onSpeechResults;
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

 const setWebSocketURL = async () => {
  const emailId = await StorageHelper.getItem("emailId");
  console.log("📧 emailId:", emailId);

  if (!emailId) {
    console.log("❌ Email ID missing");
    return;
  }

  let uniqueId;

  if (Platform.OS === "android") {
    uniqueId = await Application.getAndroidId();
  } else {
    uniqueId = await Application.getIosIdForVendorAsync();
  }

  console.log("📱 uniqueId:", uniqueId);

  if (!uniqueId) {
    console.log("❌ Device ID missing");
    return;
  }

  const url = `wss://nodeapi.dasion-training.com/web-connection-text?apiKey=${WEBSOCKET_API_KEY}&email=${encodeURIComponent(
    emailId
  )}&deviceId=${uniqueId}`;

  console.log("🔗 WS URL:", url);
  setWS_URL(url);
};



  const onSpeechResults = (event) => {
    if (event.value && event.value.length > 0) {
      const newText = event.value[0];
      setSpeakText(newText);
    }
  };

  const toggleRecording = async () => {
    if (isRecording) {
      console.log("if condition");
      await stopRecording(false);
    } else {
      console.log("else condition");
      await startRecording();
    }
  };

  // Start voice recognition.
  // This version catches an "already started" error.
  const startRecording = async () => {
    setSeconds(0)
    stopAudio();
    setIsRunning(!isRunning)
    try {
      console.log("startRecording", recognizedText);

      setRecognizedText("");
      setChatResponse("");
      setIsRecording(true);
      await Voice.start("en-US");
    } catch (e) {
      if (e.message && e.message.includes("already started")) {
        console.log("Voice recognition already started, ignoring error.");
      } else {
        console.error("startRecording error:", e);
        // setIsRecording(false);
      }
    }
  };

  // Stop voice recognition.
  // The sendText flag determines whether to send the recognized text.
  const stopRecording = async (sendText = false) => {
    setIsRunning(!isRunning)
    try {
      console.log("stopRecording", recognizedText, speakText);
      await Voice.stop();
      await Voice.cancel();
      setIsRecording(false);
      // if (wsRef.current?.readyState === 1) {
        wsRef.current.send(
          JSON.stringify({
            type: "text",
            text: speakText,
          })
        );
      // } else {
      //   console.log("⚠️ WebSocket not ready");
      // }


      // Store message in state
      setAudioMessages((prevMessages) => [
        ...prevMessages,
        { id: Date.now().toString(), text: speakText, owner: "me" },
      ]);
      setIsWaiting(true)
    } catch (e) {
      console.error("stopRecording error:", e);
      setIsRecording(false);

    }
  };

  useEffect(() => {
    // Pulse animation for mic button
    scale.value = withRepeat(
      withSequence(
        withTiming(1.2, { duration: 500, easing: Easing.ease }),
        withTiming(1, { duration: 500, easing: Easing.ease })
      ),
      -1, // Infinite repeat
      true
    );



    // Fade out animation for text
    opacity.value = withSequence(withTiming(0, { duration: 3000, easing: Easing.ease }));


  }, []);

  const navigation = useNavigation();


  useEffect(() => {
    const unsubscribe = navigation.addListener("blur", () => {
      stopAudio(); // Stops audio when screen loses focus
    });

    return () => {
      console.log("I am here in return");
      unsubscribe(); // Cleanup listener when component unmounts
      stopAudio(); // Ensure audio stops if screen is unmounted
    };
  }, [navigation]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const stopAudio = () => {
    console.log("soundInstance", soundInstance)
    if (soundInstance) {
      soundInstance.stop(() => {
        console.log("Audio stopped.");
      });
      soundInstance.release();
      soundInstance = null;
    }
  };



  // Function to play Base64 audio from JSON response
  const playAudio = async (base64AudioString) => {
    try {
      if (!base64AudioString) {
        console.error("No audio data received.");
        return;
      }

      // Define file path for temporary audio file
      const filePath = `${RNFS.DocumentDirectoryPath}/temp_audio.wav`;

      // Write Base64 audio data to a .wav file
      await RNFS.writeFile(filePath, base64AudioString, "base64");

      // Set the correct sound category for iOS
      if (Platform.OS === "ios") {
        Sound.setCategory("Playback");
      }

      return new Promise((resolve, reject) => {
        soundInstance = new Sound(filePath, "", async (error) => {
          if (error) {
            console.error("Failed to load sound", error);
            setIsLoading(false);
            reject(error);
            return;
          }
          console.log("Sound loaded, now playing audio");
          setIsLoading(false);
          soundInstance.play(async (success) => {
            if (!success) {
              console.error("Sound playback failed");
            }
            soundInstance.release();
            soundInstance = null; // Reset after playback

          });
        });
        setSoundInstanceState(soundInstance);
      });
    } catch (error) {
      console.error("Error playing audio:", error);
    }
  };


  const onMessageHandler = (event) => {
    try {
      const data = JSON.parse(event.data);
      console.log("📩 WS Message:", data);

      if (data.type === "connected") {
        console.log("Server confirmed connection");
      }

      if (data.type === "audio") {
        setAudioMessages((prev) => [
          ...prev,
          { id: Date.now().toString(), text: data.label, owner: "ai" },
        ]);

        playAudio(data.audiobase64);
        setIsWaiting(false);
      }
    } catch (err) {
      console.error("❌ WS Parse Error", err);
    }
  };


  return (
    <View style={styles.container}>
      <Text
        style={{
          marginTop: 10,
          textAlign: 'center'
        }}
      >
        {"Talk with your study assistant for daily trial tasks, symptom check-ins, and study support. Just ask to get help anytime"}
      </Text>

      <ScrollView style={{ marginBottom: 30, marginTop: 10, marginLeft: 20, marginRight: 20 }}>
        {audioMessages.length === 0 ? (
          null
        ) : (
          audioMessages.map((data) => {
            return (
              <Text
                style={{
                  marginTop: 10,
                }}
              >
                {data.owner === "ai" ? "Dasion" : "Me"} - {data.text}
              </Text>
            );
          })
        )}
      </ScrollView>

      {(audioMessages.length === 0 && isRecording === false) && (
        <Text style={{ marginBottom: 60, textAlign: 'center' }}>
          Please tap button to record
        </Text>
      )}

      {isRecording && <Text style={{ marginBottom: 0, textAlign: 'center' }}>
        Your voice is currently recording...
      </Text>}
      {isRecording && <Text style={{ marginBottom: 40, textAlign: 'center' }}>
        <Text style={{ fontSize: 40, fontWeight: "bold", color: Colors.AppColor }}>{formatTime(seconds)}</Text>
      </Text>}
      {isWaiting && <Text style={{ marginBottom: 60, textAlign: 'center' }}>
        Emily is on it... Just a moment!
      </Text>}

      <View style={styles.bottomBar}>
        <Animated.View style={[styles.micButton, animatedStyle]}>
          <TouchableOpacity
            onPress={() => {
              toggleRecording();
            }}
            disabled={isWaiting ? true : false}
          >
            <Image
              style={{ height: 180, width: 180, tintColor: isWaiting ? 'gray' : Colors.AppColor }}
              source={require("../../../assets/images/LOGO_blue.png")}
            />
            <View
              style={{
                position: "absolute",
                backgroundColor: "black",
                borderRadius: 999,
                marginTop: 60,
                alignSelf: "center",
              }}
            >
              <Ionicons name="mic" size={60} color={isWaiting ? 'gray' : "white"} />
            </View>
          </TouchableOpacity>
        </Animated.View>
      </View>
      {/* <Text
        style={{
          position: "absolute",
          bottom: 100,
          marginLeft: 20,
          marginRight: 0,
          width: "100%",
          textAlign: "center",
          fontSize: 25,
        }}
      >
        {isRecording ? "Speak" : ""}
      </Text> */}
      {WS_URL !== "" && (
        <WebSocket
          url={WS_URL}
          onOpen={() => {
            console.log("✅ WebSocket Connected");
            setStatus("Connected");
          }}
          onMessage={onMessageHandler}
          onClose={(e) => {
            console.log("❌ WebSocket Closed", e.code, e.reason);
            setStatus("Disconnected");
          }}
          onError={(e) => {
            console.log("🚨 WebSocket Error", e.message);
            setStatus("Error");
          }}
          ref={(ws) => (wsRef.current = ws)}
          reconnect
        />
      )}

    </View>
  );
};

VoiceChat.navigationOptions = navigationOptions();
export default VoiceChat;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
    // justifyContent:'center'
  },
  message: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderRadius: 20,
    marginVertical: 10,
  },
  sent: {
    alignSelf: "flex-end",
    backgroundColor: Colors.AppColor,
  },
  received: {
    alignSelf: "flex-start",
    backgroundColor: "#E5E5EA",
  },
  time: {
    marginLeft: 10,
    fontSize: 12,
    color: "gray",
  },
  time1: {
    marginLeft: 10,
    fontSize: 13,
    color: Colors.white,
  },
  bottomBar: {
    // top: Dimensions.get("screen").height / 4,
    marginBottom: 30,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  micButton: {
    width: 200,
    height: 200,
    borderRadius: 99999,
    backgroundColor: "#1A1A2E",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#000",
    shadowColor: "#000",
    shadowOpacity: 0.8,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 10,
    elevation: 5,
  },
  musicWave: {
    height: 30,
    width: "60%",
  },
  clickMeText: {
    bottom: 100,
    // marginBottom:60,
    // margi:100,
    position: "absolute",
    // color:'yellow',
    fontSize: 15,
    // fontWeight: "bold",
    textAlign: "center",
    color: "gray",
    width: "100%",
    // backgroundColor:'red'
    // ,
  },
});
