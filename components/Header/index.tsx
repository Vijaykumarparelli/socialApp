import { Text, TouchableOpacity, View } from 'react-native';
import Title from '../Title';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import style from './style';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '../../navigation/routes';

const Header = () => {
  const navigation = useNavigation();
  return (
    <View style={style.header}>
      <Title title="Let’s Explore" />
      <TouchableOpacity
        style={style.messageIcon}
        onPress={() => navigation.navigate(Routes.Profile)}
      >
        <FontAwesomeIcon icon={faEnvelope} size={20} color="#898DAE" />
        <View style={style.notify}>
          <Text style={style.notifyMsg}>2</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};
export default Header;
