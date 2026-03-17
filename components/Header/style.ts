import { StyleSheet } from 'react-native';
import { getFontFamily } from '../../assets/fonts/fontHelper';

const style = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 27,
    marginRight: 17,
    marginTop: 30,
  },
  messageIcon: {
    padding: 14,
    backgroundColor: '#f9fafb',
    borderRadius: 100,
    position: 'relative',
  },
  notify: {
    backgroundColor: '#f35bac',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    height: 10,
    width: 10,
    position: 'absolute',
    right: 12,
    top: 12,
  },
  notifyMsg: {
    color: '#fff',
    fontFamily: getFontFamily('Inter', '600'),
    fontSize: 6,
  },
});
export default style;
