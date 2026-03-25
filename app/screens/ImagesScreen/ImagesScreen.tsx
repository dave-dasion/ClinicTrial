import { useNavigation } from "@react-navigation/native";
import { NavStatelessComponent } from "interfaces";
import React from "react";
import {
  FlatList,
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { Colors } from "style";
import navigationOptions from "./ImagesScreen.navigationOptions";

const data = [
  {
    id: "1",
    imageUrl: require("../../../assets/memoryboost/Game1.png"),
    header: "Yesterday’s Story",
    subHeaderText: "Reinforce recent memory recall",
    emilyURL:`https://dasion-guider.com/eldercare?email=wayne@dasion.ai&conversationname=yesterdays_story`,
    points: [
      { text: "The voice agent starts by asking, “What did you do yesterday?”" },
      { text: "The user describes a memory (e.g., “I had coffee and walked in the garden”)." },
      { text: "After some time (e.g., 10 minutes or later in the day), the agent asks:" },
      { text: "“Can you tell me again what you did yesterday?”" },
      {
        text:
          "If the user struggles, the agent gives gentle hints based on what was previously said.",
      },
    ],
    agent: [
      { text: "Provides hints like 'Did you drink something warm?'" },
      {
        text:
          "Tracks memory retention over time and adjusts difficulty (e.g., asking about events fromtwo days ago).",
      },
      {
        text: "Uses positive reinforcement: “Great job remembering your morning walk! Keep it up!”",
      },
    ],
  },
  {
    id: "2",
    imageUrl: require("../../../assets/images/image1.png"),
    header: "Music Memory Game",
    subHeaderText: "Trigger long-term memories using music",
    emilyURL:`https://dasion-guider.com/eldercare?email=wayne@dasion.ai&conversationname=music_memory_game`,
    points: [
      {
        text:
          "The AI plays a short clip of an old song (e.g., “Can’t Help Falling in Love” by ElvisPresley).",
      },
      { text: "The user tries to name the song or singer." },
      {
        text:
          "If they recognize it, the agent asks: “Do you have any memories associated with thissong?”",
      },
      {
        text:
          "The user shares their memory, strengthening past recollection and storytelling skills.",
      },
    ],
    agent: [
      { text: "Provides hints (e.g., “This song was popular in the 1960s”)." },
      { text: "If a user struggles, the AI offers multiple-choice answers" },
      {
        text: "Can create a personalized playlist of their favorite songs based on their responses",
      },
    ],
  },
  {
    id: "3",
    imageUrl: require("../../../assets/memoryboost/Game3.jpeg"),
    header: "Who’s in the Family?",
    subHeaderText: "Strengthen name-face association and personal memory recall",
    emilyURL:`https://dasion-guider.com/eldercare?email=wayne@dasion.ai&conversationname=who_is_in_the_family`,
    points: [
      {
        text:
          "The AI asks about family members:“Can you tell me about your children/grandchildren?”",
      },
      {
        text:
          "If the user struggles, the agent provides hints:“Your grandson who loves soccer, do you remember his name?”",
      },
      {
        text:
          "The AI can also show family photos (if integrated with a smart device) and ask:“Who is this person?”",
      },
    ],
    agent: [
      {
        text:
          "Reinforces relationships: “Yes, that’s your daughter Emma! She visited last weekend.”",
      },
      { text: "Allows caregivers to upload family details so the AI can provide custom hints." },
      { text: "Uses gentle encouragement to prevent frustration." },
    ],
  },
  {
    id: "4",
    imageUrl: require("../../../assets/memoryboost/Game4.jpeg"),
    header: "Daily Routine Quiz",
    subHeaderText: "Reinforce habit formation and time-based memory",
    emilyURL:`https://dasion-guider.com/eldercare?email=wayne@dasion.ai&conversationname=daily_routine_qui`,
    points: [
      {
        text: "The agent asks about daily tasks:“Did you have breakfast today? What did you eat?”",
      },
      { text: "It later follows up:“Can you tell me again what you had for breakfast?”" },
      {
        text:
          "The AI can remind users of routines if they forget:“It looks like you haven’t mentioned taking your morning medicine yet. Would you like to do that now?”",
      },
    ],
    agent: [
      { text: "Provides gentle reminders without overwhelming the user." },
      { text: "Keeps a routine log to track memory performance." },
      {
        text:
          "Encourages storytelling (e.g., “Your coffee sounds great! How did you first learn to makecoffee?”)",
      },
    ],
  },
  {
    id: "5",
    imageUrl: require("../../../assets/memoryboost/Game5.png"),
    header: "Memory Lane (Photo Recall Game)",
    subHeaderText: "Strengthen visual memory recall and personal history engagement",
    emilyURL:`https://dasion-guider.com/eldercare?email=wayne@dasion.ai&conversationname=memory_lane_photo_recall_game`,
    points: [
      {
        text:
          "The AI presents a photo from their past (e.g., a vacation, wedding, or childhoodmemory).",
      },
      { text: "The user describes what they remember" },
      { text: "If they struggle, the agent asks: “Was this taken at the beach or a park?”" },
      {
        text: "The AI encourages deeper reflection:“Tell me what you were feeling in this moment.”",
      },
    ],
    agent: [
      { text: "Uses gentle prompts to trigger memories." },
      { text: "Adjusts difficulty (e.g., first showing recent photos, then older ones)." },
      { text: "Keeps family engaged by allowing caregivers to upload new images." },
    ],
  },
  {
    id: "6",
    imageUrl: require("../../../assets/memoryboost/Game6.jpeg"),
    header: "Shopping List Recall",
    subHeaderText: "Train short-term memory in a practical way",
    emilyURL:`https://dasion-guider.com/eldercare?email=wayne@dasion.ai&conversationname=shopping_list_recall`,
    points: [
      { text: "The AI reads a simple shopping list (e.g., “Milk, bread, eggs, apples”)." },
      { text: "After a pause, the user repeats as many as they remember." },
      { text: "The AI gradually increases the list size" },
    ],
    agent: [
      { text: "Offers hints (e.g., “One of the items is a fruit”)" },
      { text: "Adjusts difficulty based on performance trends" },
      { text: "Can be expanded to include daily tasks or medication lists." },
    ],
  },
  {
    id: "7",
    imageUrl: require("../../../assets/memoryboost/Game7.png"),
    header: "Home Objects Memory Game",
    subHeaderText: "Strengthen spatial memory",
    emilyURL:`https://dasion-guider.com/eldercare?email=wayne@dasion.ai&conversationname=home_objects_memory_game`,
    points: [
      {
        text:
          "The AI describes where things are:“Your keys are on the dining table next to the lamp.”",
      },
      { text: "Later, the AI asks:“Where did we say your keys were?”" },
      { text: "Can expand to multiple household objects." },
    ],
    agent: [
      { text: "Helps users locate frequently misplaced objects." },
      { text: "Provides reminders based on personalized data." },
    ],
  },
  {
    id: "8",
    imageUrl: require("../../../assets/memoryboost/Game8.png"),
    header: "Finish the Proverb",
    subHeaderText: "Strengthen semantic memory using familiar phrases",
    emilyURL:`https://dasion-guider.com/eldercare?email=wayne@dasion.ai&conversationname=finish_the_proverb`,
    points: [
      { text: "The AI starts a well-known proverb, and the user finishes it:" },
      { text: "“A penny for your … (thoughts).”" },
      { text: "“A rolling stone gathers … (no moss).”" },
      { text: "If they struggle, the AI provides hints." },
      { text: "Can include personalized phrases based on the user’s past sayings." },
    ],
    agent: [
      { text: "Keeps the game engaging by adding humor." },
      { text: "Tracks which proverbs are easier or harder for the user." },
    ],
  },
  {
    id: "9",
    imageUrl: require("../../../assets/memoryboost/Game9.png"),
    header: "Number Recall Challenge",
    subHeaderText: "Improve numeric memory",
    emilyURL:`https://dasion-guider.com/eldercare?email=wayne@dasion.ai&conversationname=number_recall_challeng`,
    points: [
      { text: "The AI reads a short series of numbers (e.g., “4-2-8-9”)" },
      { text: "The user must recite them back in order" },
      { text: "The sequence gets longer as they improve" },
    ],
    agent: [
      { text: "Provides mnemonic tips for numbers (e.g., “Think of birthdays”)." },
      { text: "Adjusts difficulty based on user performance." },
    ],
  },
  {
    id: "10",
    imageUrl: require("../../../assets/memoryboost/Game10.jpeg"),
    header: "Conversation Starters",
    subHeaderText: "Encourage verbal engagement and recall",
    emilyURL:`https://dasion-guider.com/eldercare?email=wayne@dasion.ai&conversationname=conversation_starters`,
    points: [
      { text: "The AI asks an open-ended question:" },
      { text: "“What was your first job like?”" },
      { text: "“Tell me about a time you felt really proud.”" },
      { text: "The user shares a memory, strengthening verbal skills." },
    ],
    agent: [
      { text: "Follows up with related questions." },
      { text: "Tracks common themes and encourages repetition for reinforcement." },
    ],
  },
];

const ImagesScreen: NavStatelessComponent = () => {
  const navigation = useNavigation();
  const { width } = Dimensions.get("window");

  const numColumns = 2; // Adjust based on your needs
  const itemWidth = width / numColumns - 10; // Subtract margin/padding if needed

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.itemContainer,
        {
          width: itemWidth,
        },
      ]}
      activeOpacity={0.8}
      onPress={() => navigation.navigate("ImageDetails", { data: item })}
    >
      <Image source={item.imageUrl} style={styles.image} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        // contentContainerStyle={styles.gridContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    justifyContent: "space-between",
    paddingHorizontal:10,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  itemContainer: {
    // padding: 5,
    // marginVertical: 5,
    alignItems: "center",
    // backgroundColor:'red'
    // flex: 1,
    // width: 190,
    // height: 180,
    // // margin: 5,
    // backgroundColor: '#f8f8f8',
    // borderRadius: 8,
    // padding: 5,
    // alignItems: 'center',
  },
  image: {
    width: 180,
    height: 180,
    marginBottom: 10,
    borderRadius: 10,
    // backgroundColor:'yellow'
  },
  text: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
  },
});

ImagesScreen.navigationOptions = navigationOptions();

export default ImagesScreen;
