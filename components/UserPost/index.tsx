import { Image, Text, View } from 'react-native';
import { UserPostProps } from '../UserPosts';
import UserProfileImage from '../UserProfileImage';
import style from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faEllipsisH } from '@fortawesome/free-solid-svg-icons/faEllipsisH';
import {
  faCommentDots,
  faHeart,
  faBookmark,
} from '@fortawesome/free-regular-svg-icons';

const UserPost = ({
  profileImage,
  firstName,
  lastName,
  location,
  image,
  likes,
  comments,
  bookmarks,
}: UserPostProps) => {
  return (
    <View style={style.userPostContainer}>
      <View style={style.userContainer}>
        <View style={style.leftSection}>
          <UserProfileImage image={profileImage} type="md" />
          <View style={style.textContainer}>
            <Text style={style.userName}>
              {firstName} {lastName}
            </Text>
            <Text style={style.userLocation}>{location}</Text>
          </View>
        </View>
        <FontAwesomeIcon icon={faEllipsisH} color="#79869F" size={24} />
      </View>
      <View style={style.postImage}>
        <Image source={image} />
      </View>
      <View style={style.actionContainer}>
        <View style={style.action}>
          <FontAwesomeIcon color="#79869f" icon={faHeart} />
          <Text style={style.actionText}>{likes}</Text>
        </View>
        <View style={style.action}>
          <FontAwesomeIcon color="#79869f" icon={faCommentDots} />
          <Text style={style.actionText}>{comments}</Text>
        </View>
        <View style={style.action}>
          <FontAwesomeIcon color="#79869f" icon={faBookmark} />
          <Text style={style.actionText}>{bookmarks}</Text>
        </View>
      </View>
    </View>
  );
};
export default UserPost;
