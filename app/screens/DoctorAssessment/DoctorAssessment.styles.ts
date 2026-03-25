import { Dimensions, StyleSheet } from "react-native";
import { Colors, Font, Layout } from "style";
const Height = Dimensions.get('window').height;

export default StyleSheet.create({
  container: {
    // ...Layout.containerWithPadding,
    flex: 1,
    padding:10,
    backgroundColor:Colors.white,
  },
  container1: {
    // ...Layout.containerWithPadding,
    flex: 1,
    padding:10,
    backgroundColor:Colors.white,
  },
  headingStyle:{
    fontSize:19,
    fontWeight:'bold',
    color:'#000'
  },
  descriptionTextStyle:{
    fontSize:13,
    fontWeight:'500',
    color:'gray',
    // left:10
  },
  // Trial Tasks styles
  taskItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.grey,
    flexDirection: 'row',
    alignItems: 'center',
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 40,
  },
  modalContainer: {
    margin: 20,
    backgroundColor: Colors.white,
    borderRadius: 8,
    padding: 16,
  },
});
