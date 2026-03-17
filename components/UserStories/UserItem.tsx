import { Text, View } from 'react-native';
import { userStoryProps } from '.';
import style from './style';
import UserProfileImage from '../UserProfileImage';

const UserItem = ({ profileImage, firstName }: userStoryProps) => {
  return (
    <View style={style.storyContainer}>
      <UserProfileImage image={profileImage} />
      <Text style={style.firstName}>{firstName}</Text>
    </View>
  );
};

export default UserItem;
