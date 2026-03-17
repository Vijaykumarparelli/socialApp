import { StyleSheet } from 'react-native';
import { getFontFamily } from '../../assets/fonts/fontHelper';

const style = StyleSheet.create({
  userContainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftSection: {
    flexDirection: 'row',
    gap: 10,
  },
  textContainer: {
    justifyContent: 'center',
  },
  userName: {
    color: '#000',
    fontFamily: getFontFamily('Inter', '600'),
    fontSize: 16,
  },
  userLocation: {
    color: '#79869f',
    fontSize: 12,
    fontFamily: getFontFamily('Inter', '400'),
    marginTop: 5,
  },
  postImage: {
    alignItems: 'center',
    marginTop: 20,
  },
  userPostContainer: {
    marginTop: 35,
  },
  actionContainer: {
    flexDirection: 'row',
    alignContent: 'center',
    gap: 25,
    marginTop: 20,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  actionText: {
    color: '#79869f',
    fontSize: 14,
    fontFamily: getFontFamily('Inter', '400'),
  },
});
export default style;
