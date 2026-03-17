import { StyleSheet } from 'react-native';
import { getFontFamily } from '../../assets/fonts/fontHelper';

const style = StyleSheet.create({
  userStoryContainer: {
    marginTop: 20,
  },
  storyContainer: {
    marginRight: 20,
  },

  firstName: {
    fontFamily: getFontFamily('Inter', '500'),
    fontSize: 14,
    color: '#022150',
    marginTop: 8,
    textAlign: 'center',
  },
});
export default style;
