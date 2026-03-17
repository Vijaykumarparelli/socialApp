import { StyleSheet } from 'react-native';
import { getFontFamily } from '../fonts/fontHelper';

const globalStyles = StyleSheet.create({
  firstName: {
    fontFamily: getFontFamily('Inter', '500'),
    fontSize: 14,
    color: '#022150',
    marginTop: 8,
    textAlign: 'center',
  },
  storyImageContainer: {
    borderWidth: 1,
    borderColor: '#f35bac',
    borderRadius: 65,
    padding: 3,
  },
  storyImage: {
    width: 65,
    height: 65,
  },
});

export default globalStyles;
