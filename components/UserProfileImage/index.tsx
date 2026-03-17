import { Image, View } from 'react-native';
import style from './style';

const UserProfileImage = ({
  image,
  type = 'lg',
}: {
  image: object;
  type?: 'md' | 'lg';
}) => {
  return (
    <View style={style.storyImageContainer}>
      <Image source={image} style={style?.[type]} />
    </View>
  );
};

export default UserProfileImage;
