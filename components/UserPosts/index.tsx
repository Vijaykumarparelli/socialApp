import { FlatList, View } from 'react-native';
import UserPost from '../UserPost';
import style from './style';
import UserStories from '../UserStories';
import Header from '../Header';

export interface UserPostProps {
  id: number;
  firstName: string;
  lastName: string;
  location: string;
  likes: number;
  comments: number;
  bookmarks: number;
  image: object;
  profileImage: object;
}

const UserPosts = () => {
  return (
    <View style={style.postsContainer}>
      <FlatList
        ListHeaderComponent={
          <>
            <Header />
            <UserStories />
          </>
        }
        showsVerticalScrollIndicator={false}
        data={userPosts}
        renderItem={({ item }) => <UserPost {...item} />}
      />
    </View>
  );
};
export default UserPosts;

const userPosts: UserPostProps[] = [
  {
    id: 1,
    firstName: 'Allison',
    lastName: 'Becker',
    location: 'Boston, MA',
    likes: 1201,
    comments: 24,
    bookmarks: 55,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    id: 2,
    firstName: 'James',
    lastName: 'Smith',
    location: 'New York, NY',
    likes: 980,
    comments: 15,
    bookmarks: 40,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    id: 3,
    firstName: 'Emma',
    lastName: 'Johnson',
    location: 'Chicago, IL',
    likes: 1430,
    comments: 33,
    bookmarks: 60,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    id: 4,
    firstName: 'Liam',
    lastName: 'Williams',
    location: 'Austin, TX',
    likes: 870,
    comments: 12,
    bookmarks: 25,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    id: 5,
    firstName: 'Olivia',
    lastName: 'Brown',
    location: 'Seattle, WA',
    likes: 1560,
    comments: 45,
    bookmarks: 70,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    id: 6,
    firstName: 'Noah',
    lastName: 'Jones',
    location: 'Denver, CO',
    likes: 760,
    comments: 18,
    bookmarks: 22,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    id: 7,
    firstName: 'Ava',
    lastName: 'Garcia',
    location: 'Miami, FL',
    likes: 1345,
    comments: 28,
    bookmarks: 50,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    id: 8,
    firstName: 'Elijah',
    lastName: 'Miller',
    location: 'San Diego, CA',
    likes: 690,
    comments: 9,
    bookmarks: 18,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    id: 9,
    firstName: 'Sophia',
    lastName: 'Davis',
    location: 'Atlanta, GA',
    likes: 1650,
    comments: 41,
    bookmarks: 80,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    id: 10,
    firstName: 'Lucas',
    lastName: 'Rodriguez',
    location: 'Phoenix, AZ',
    likes: 920,
    comments: 16,
    bookmarks: 35,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },

  {
    id: 11,
    firstName: 'Mia',
    lastName: 'Martinez',
    location: 'Dallas, TX',
    likes: 1210,
    comments: 22,
    bookmarks: 47,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    id: 12,
    firstName: 'Ethan',
    lastName: 'Hernandez',
    location: 'San Jose, CA',
    likes: 810,
    comments: 14,
    bookmarks: 30,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    id: 13,
    firstName: 'Charlotte',
    lastName: 'Lopez',
    location: 'Orlando, FL',
    likes: 1490,
    comments: 36,
    bookmarks: 66,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    id: 14,
    firstName: 'Amelia',
    lastName: 'Gonzalez',
    location: 'Las Vegas, NV',
    likes: 1020,
    comments: 20,
    bookmarks: 38,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    id: 15,
    firstName: 'Benjamin',
    lastName: 'Wilson',
    location: 'Portland, OR',
    likes: 730,
    comments: 11,
    bookmarks: 21,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    id: 16,
    firstName: 'Harper',
    lastName: 'Anderson',
    location: 'Detroit, MI',
    likes: 1580,
    comments: 39,
    bookmarks: 74,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    id: 17,
    firstName: 'Alexander',
    lastName: 'Thomas',
    location: 'San Antonio, TX',
    likes: 860,
    comments: 13,
    bookmarks: 27,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    id: 18,
    firstName: 'Evelyn',
    lastName: 'Taylor',
    location: 'Nashville, TN',
    likes: 1415,
    comments: 31,
    bookmarks: 62,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    id: 19,
    firstName: 'Daniel',
    lastName: 'Moore',
    location: 'Charlotte, NC',
    likes: 790,
    comments: 10,
    bookmarks: 24,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    id: 20,
    firstName: 'Abigail',
    lastName: 'Jackson',
    location: 'Columbus, OH',
    likes: 1325,
    comments: 27,
    bookmarks: 58,
    image: require('../../assets/images/default_post.png'),
    profileImage: require('../../assets/images/default_profile.png'),
  },
];
