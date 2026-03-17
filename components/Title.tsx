import { StyleSheet, Text } from 'react-native';
import { getFontFamily } from '../assets/fonts/fontHelper';

interface TitleProps {
  title: string;
}

const Title = ({ title }: TitleProps) => {
  return <Text style={style.title}> {title}</Text>;
};
export default Title;

const style = StyleSheet.create({
  title: {
    fontFamily: getFontFamily('Inter', '600'),
    fontSize: 24,
    color: '#022150',
  },
});
