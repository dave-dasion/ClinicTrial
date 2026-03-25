import { TranslateClient, TranslateTextCommand } from '@aws-sdk/client-translate';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { Colors } from 'style';
import { Dropdown } from 'react-native-element-dropdown';
import { Ionicons } from '@expo/vector-icons';
import Voice from '@react-native-voice/voice';
import Sound from 'react-native-sound';
import { useNavigation } from '@react-navigation/native';
import navigationOptions from './Recoder.navigationOptions';
import RBSheet from 'react-native-raw-bottom-sheet';
import { NavStatelessComponent } from 'interfaces';
import 'react-native-get-random-values';
import AxiosHelper from 'utils/AxiosHelper';
import axios from 'axios';

const Recoder: NavStatelessComponent = () => {
  const data = [
    { label: 'SOAP Notes', value: 'soap' },
    { label: 'Discharge Notes', value: 'discharge' },
  ];

  const languageOptions = [
    { label: 'English (US)', value: 'en-US' },
    { label: 'Spanish (Spain)', value: 'es-ES' },
    { label: 'French (France)', value: 'fr-FR' },
    { label: 'German (Germany)', value: 'de-DE' },
    { label: 'Hindi (India)', value: 'hi-IN' },
  ];
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState('soap');
  const [showButton, setShowButton] = useState(true);
  const timerRef = useRef(null);
  const [speakText, setSpeakText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const wsRef = useRef(null);
  const navigation = useNavigation();
  const [isRecording, setIsRecording] = useState(false);
  const [sourceLang, setSourceLang] = useState('en-US');
  const [targetLang, setTargetLang] = useState('es-ES');
  const sourceSheetRef = useRef();
  const targetSheetRef = useRef();
  const API_URL = "https://8c8ihoc6o5.execute-api.us-west-2.amazonaws.com/api/generate";
  const API_KEY = "xBoq2s0jzAWnVrXEsgheaMjKRjiLuht5cZ9UfrV1";

  useEffect(() => {
    Voice.onSpeechResults = onSpeechResults;
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, [sourceLang, targetLang]);


//   useEffect(() => {
//   if (speakText) {
//     translateText(speakText, sourceLang, targetLang);
//   }
// }, [targetLang]);


  

  const onSpeechResults = event => {
    if (event.value && event.value.length > 0) {
      const newText = event.value[0];
      setSpeakText(newText);
      translateText(newText, sourceLang, targetLang);
      // translateText('Hello world', 'en', 'hi');

    }
  };

  const toggleRecording = async () => {
    if (isRecording) {
      await stopRecording();
    } else {
      await startRecording();
    }
  };

  const startRecording = async () => {
    setSeconds(0);
    setIsRunning(true);
    try {
      setIsRecording(true);
      await Voice.start(sourceLang);
    } catch (e) {
      if (e.message?.includes('already started')) {
        console.log('Voice already started');
      } else {
        console.error('startRecording error:', e);
      }
    }
  };

  const stopRecording = async () => {
    setIsRunning(false);
    try {
      await Voice.stop();
      await Voice.cancel();
      setIsRecording(false);
    } catch (e) {
      console.error('stopRecording error:', e);
      setIsRecording(false);
    }
  };


 const extractBestTranslation = (res, targetLang) => {
  const normalizedTarget = normalizeLang(targetLang);

  // Prefer matches with correct target language
  const validMatch = res.data.matches?.find(
    m => m.target?.toLowerCase().startsWith(normalizedTarget)
  );

  return (
    validMatch?.translation ||
    res.data.responseData?.translatedText ||
    ''
  );
};




const normalizeLang = (lang) => {
  // 'en-US' -> 'en'
  return lang?.split('-')[0];
};


const translateText = async (text, sourceLang, targetLang) => {
  console.log(text,'text::::')
  try {
    if (!text) return;

    const source = normalizeLang(sourceLang);
    const target = normalizeLang(targetLang);

    // If same language, no translation needed
    if (source === target) {
      setTranslatedText(text);
      return;
    }

    const res = await axios.get(
      'https://api.mymemory.translated.net/get',
      {
        params: {
          q: text,
          langpair: `${source}|${target}`,
          mt: 1,
        },
      }
    );

    const translated = extractBestTranslation(res, targetLang);
    setTranslatedText(translated);
  } catch (error) {
    console.log(
      'Translation error:',
      error?.response?.data || error.message
    );
    setTranslatedText('');
  }
};


  const shopNotesApi = async () => {
    setLoading(true);

    const userData = {
      dialogue: speakText
    };


    try {
      const response = await axios.post(
        API_URL,
        userData, // send dialogue as JSON
        {
          headers: {
            "Content-Type": "application/json",
            "x-api-key": API_KEY,
          },
          maxBodyLength: Infinity,
        }
      );
      if (response) {
        console.log(response,'response:::')
        navigation.navigate('GenerateNotes', { data: response?.data?.soap_notes })
      }
      // return response.data; // return API response
    } catch (error) {
      console.error("API Error:", error.response?.data || error.message);
      throw error;
    } finally {
      setLoading(false);

    }
 
  };


  const DischargeApi = async () => {
    setLoading(true);

    const userData = {
      dialogue: speakText
    }

    try {
      const response = await AxiosHelper.post('generate_discharge_notes', userData);
      if (response) {
        navigation.navigate('GenerateNotes', { data: response?.data?.discharge_notes })
      }
      console.log("Response:", response.data.discharge_notes);
    } catch (err) {
      console.log("Error occurred:", err);
    } finally {
      setLoading(false);

    }
  };


  return (
    <ScrollView style={styles.container}>
      {loading && (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={Colors.AppColor} />
        </View>
      )}
      <TouchableOpacity
        style={[
          styles.mikeCircle,
          { backgroundColor: isRecording ? Colors.AppColor : '#f8f9fb' },
        ]}
        onPress={toggleRecording}
      >
        <Image
          style={[styles.mikeIcon, { tintColor: isRecording ? Colors.white : Colors.black }]}
          source={require('../../../assets/images/mike.png')}
        />
      </TouchableOpacity>

      <Text style={styles.doctorNotesText}>Select Type of Doctor Notes</Text>
      <Dropdown
        style={styles.dropdown}
        containerStyle={styles.dropdownContainer}
        data={data}
        labelField="label"
        valueField="value"
        value={value}
        onChange={item => setValue(item.value)}
        renderItem={item => (
          <View style={styles.itemContainer}>
            <View style={styles.itemRow}>
              <Text style={styles.itemText}>{item.label}</Text>
              {value === item.value && (
                <Ionicons name="checkmark" size={18} color="black" />
              )}
            </View>
            <View style={styles.separator} />
          </View>
        )}
        selectedTextStyle={styles.selectedTextStyle}
        placeholderStyle={styles.placeholderStyle}
      />

      <TouchableOpacity
        style={styles.buttonsStyle}
        onPress={() => setShowButton(!showButton)}
      >
        <Text style={styles.buttonText}>
          {showButton ? 'Hide Language option' : 'Show Advanced Language Options'}
        </Text>
      </TouchableOpacity>

      {showButton && (
        <>
          <View style={styles.rowView}>
            <View style={styles.fullWidth}>
              <Text>Source Language</Text>
              <TouchableOpacity
                onPress={async () => {
                  sourceSheetRef.current.open();
                }}
                style={styles.dropdown1}
              >
                <Text style={styles.itemText}>
                  {languageOptions.find(item => item.value === sourceLang)?.label}
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.fullWidth}>
              <Text>Translate To</Text>
              <TouchableOpacity
                onPress={async () => {
                  targetSheetRef.current.open();
                }}
                style={styles.dropdown1}
              >
                <Text style={styles.itemText}>
                  {languageOptions.find(item => item.value === targetLang)?.label}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.rowView1}>
            <Text style={styles.fullText}>Full Transcript</Text>
            {speakText && (
              <TouchableOpacity
                style={styles.clearButton}
                onPress={() => {
                  setSpeakText('');
                  setTranslatedText('');
                }}
              >
                <Text style={styles.fullText}>clear</Text>
              </TouchableOpacity>
            )}
          </View>
          <View style={styles.transcriptBox}>
            <ScrollView>
              <Text style={styles.clickText}>{speakText}</Text>
            </ScrollView>
          </View>
        </>
      )}

      <Text style={styles.transletText}>Translated Text</Text>
      <View style={styles.transcriptBox}>
        <ScrollView>
          <Text style={styles.clickText}>{translatedText}</Text>
        </ScrollView>
      </View>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: speakText ? '#63a9f8' : 'gray' }]}
        disabled={speakText ? false : true}
        onPress={() => value === 'soap' ? shopNotesApi() : DischargeApi()}
      >
        <Text style={styles.generateText}>Generate Notes</Text>
      </TouchableOpacity>

      {/* Source Language Bottom Sheet */}
      <RBSheet
        ref={sourceSheetRef}
        height={300}
        openDuration={250}
        customStyles={{
          container: { borderTopLeftRadius: 12, borderTopRightRadius: 12 },
        }}
      >
        <ScrollView>
          {languageOptions.map(item => (
            <TouchableOpacity
              key={item.value}
              onPress={async () => {
                if (item.value !== sourceLang) {
                  await stopRecording();
                  setSourceLang(item.value);
                }
                sourceSheetRef.current.close();
              }}
              style={styles.sheetItem}
            >
              <View style={styles.itemRow}>
                <Text style={styles.itemText}>{item.label}</Text>
                {item.value === sourceLang && (
                  <Ionicons name="checkmark" size={18} color="#4CAF50" />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </RBSheet>

      {/* Target Language Bottom Sheet */}
      <RBSheet
        ref={targetSheetRef}
        height={300}
        openDuration={250}
        customStyles={{
          container: { borderTopLeftRadius: 12, borderTopRightRadius: 12 },
        }}
      >
        <ScrollView>
          {languageOptions.map(item => (
            <TouchableOpacity
              key={item.value}
              onPress={async () => {
                if (item.value !== targetLang) {
                  await stopRecording();
                  setTargetLang(item.value);
                }
                targetSheetRef.current.close();
                setSpeakText('');
                setTranslatedText('');
              }}
              style={styles.sheetItem}
            >
              <View style={styles.itemRow}>
                <Text style={styles.itemText}>{item.label}</Text>
                {item.value === targetLang && (
                  <Ionicons name="checkmark" size={18} color="#4CAF50" />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </RBSheet>
    </ScrollView>
  );
};

Recoder.navigationOptions = navigationOptions();

export default Recoder;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20,
  },
  mikeCircle: {
    height: 150,
    width: 150,
    borderRadius: 75,
    shadowColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
    alignSelf: 'center',
  },
  mikeIcon: {
    height: 105,
    width: 105,
    resizeMode: 'contain',
  },
  doctorNotesText: {
    fontSize: 10,
    alignSelf: 'center',
    marginTop: 15,
  },
  dropdown: {
    height: 40,
    width: '50%',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#f8f9fb',
    marginTop: '2%',
    alignSelf: 'center',
  },
  dropdown1: {
    height: 40,
    width: '85%',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 5,
    backgroundColor: '#f8f9fb',
    marginTop: '2%',
    justifyContent: 'center',
  },
  dropdownContainer: {
    borderRadius: 8,
    paddingVertical: 4,
  },
  itemContainer: {
    paddingHorizontal: 12,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  itemText: {
    fontSize: 12,
  },
  selectedTextStyle: {
    fontSize: 12,
    color: '#000',
    fontWeight: '700',
  },
  placeholderStyle: {
    fontSize: 10,
    color: '#aaa',
  },
  separator: {
    height: 1,
    backgroundColor: '#e0e0e0',
  },
  buttonsStyle: {
    height: 40,
    width: '60%',
    marginTop: '5%',
    borderRadius: 75,
    backgroundColor: '#f8f9fb',
    shadowColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
    padding: 10,
    alignSelf: 'center',
  },
  buttonText: {
    fontSize: 11,
  },
  rowView: {
    flexDirection: 'row',
    width: '60%',
    marginLeft: '10%',
    marginTop: '5%',
    justifyContent: 'space-between',

  },
  rowView1: {
    flexDirection: 'row',
    marginTop: '8%',
    justifyContent: 'space-between',
  },
  fullWidth: {
    width: '60%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  transcriptBox: {
    height: 90,
    width: '100%',
    backgroundColor: '#f8f9fb',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginTop: 5
  },
  fullText: {
    fontSize: 14,
    color: '#525252',
    fontWeight: '700',
    // marginTop: '6%',
  },
  transletText: {
    fontSize: 14,
    color: '#525252',
    fontWeight: '700',
    marginTop: '2%',
  },
  button: {
    height: 30,
    width: '40%',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: '2%',
    borderRadius: 5,
  },
  generateText: {
    color: Colors.white,
    fontWeight: '600',
  },
  clickText: {
    fontSize: 12,
    color: '#525252',
  },
  sheetItem: {
    paddingHorizontal: 20,
    paddingVertical: 5,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
  clearButton: {
    backgroundColor: '#dbdbdb',
    width: '15%',
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10
  },
  loaderContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
});


