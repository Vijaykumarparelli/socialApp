import { FlatList, View } from 'react-native';
import style from './style';
import UserItem from './UserItem';
import { useEffect, useState } from 'react';

export interface userStoryProps {
  firstName: string;
  id: number;
  profileImage: object;
}

interface UserState {
  page: number;
  count: number;
  data: userStoryProps[];
  isLoading: boolean;
}
const UserStories = () => {
  const [state, setState] = useState<UserState>({
    page: 1,
    count: 10,
    data: [],
    isLoading: false,
  });
  const updateState = (value: Partial<UserState>) => {
    setState(prev => ({
      ...prev,
      ...value,
    }));
  };
  useEffect(() => {
    updateState({ isLoading: true });
    const data = pagination(userStories, state.page, state.count);
    updateState({ isLoading: false, data: [...state.data, ...data] });
  }, [state.page]);
  const pagination = (
    database: userStoryProps[],
    page: number,
    count: number,
  ) => {
    const start = (page - 1) * count;
    const end = start + count;
    if (start >= database.length) return [];
    return database.slice(start, end);
  };
  return (
    <View style={style.userStoryContainer}>
      <FlatList
        onEndReachedThreshold={0.5}
        onEndReached={() => updateState({ page: state.page + 1 })}
        horizontal
        showsHorizontalScrollIndicator={false}
        data={state.data}
        keyExtractor={item => `user_story_${item.id}`}
        renderItem={({ item }) => (
          <UserItem
            key={item.id}
            firstName={item.firstName}
            profileImage={item.profileImage}
            id={item.id}
          />
        )}
      />
    </View>
  );
};
export default UserStories;

const userStories: userStoryProps[] = [
  {
    firstName: 'Joseph',
    id: 1,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Angel',
    id: 2,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'White',
    id: 3,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Olivier',
    id: 4,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Nata',
    id: 5,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Nicolas',
    id: 6,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Nino',
    id: 7,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Nana',
    id: 8,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Adam',
    id: 9,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Liam',
    id: 10,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Noah',
    id: 11,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Oliver',
    id: 12,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Elijah',
    id: 13,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'James',
    id: 14,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'William',
    id: 15,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Benjamin',
    id: 16,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Lucas',
    id: 17,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Henry',
    id: 18,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Alexander',
    id: 19,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Mason',
    id: 20,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Michael',
    id: 21,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Daniel',
    id: 22,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Jacob',
    id: 23,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Logan',
    id: 24,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Jackson',
    id: 25,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Levi',
    id: 26,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Sebastian',
    id: 27,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Mateo',
    id: 28,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Jack',
    id: 29,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Owen',
    id: 30,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Ethan',
    id: 31,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Aiden',
    id: 32,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Samuel',
    id: 33,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'David',
    id: 34,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Josephine',
    id: 35,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Sophia',
    id: 36,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Isabella',
    id: 37,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Mia',
    id: 38,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Charlotte',
    id: 39,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Amelia',
    id: 40,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Harper',
    id: 41,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Evelyn',
    id: 42,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Abigail',
    id: 43,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Emily',
    id: 44,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Elizabeth',
    id: 45,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Mila',
    id: 46,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Ella',
    id: 47,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Avery',
    id: 48,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Sofia',
    id: 49,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Camila',
    id: 50,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Aria',
    id: 51,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Scarlett',
    id: 52,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Victoria',
    id: 53,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Madison',
    id: 54,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Luna',
    id: 55,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Grace',
    id: 56,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Chloe',
    id: 57,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Penelope',
    id: 58,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Layla',
    id: 59,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Riley',
    id: 60,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Zoey',
    id: 61,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Nora',
    id: 62,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Lily',
    id: 63,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Hannah',
    id: 64,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Lillian',
    id: 65,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Addison',
    id: 66,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Aubrey',
    id: 67,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Ellie',
    id: 68,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Stella',
    id: 69,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Natalie',
    id: 70,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Zoe',
    id: 71,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Leah',
    id: 72,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Hazel',
    id: 73,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Violet',
    id: 74,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Aurora',
    id: 75,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Savannah',
    id: 76,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Audrey',
    id: 77,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Brooklyn',
    id: 78,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Bella',
    id: 79,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Claire',
    id: 80,
    profileImage: require('../../assets/images/default_profile.png'),
  },

  {
    firstName: 'Skylar',
    id: 81,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Lucy',
    id: 82,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Paisley',
    id: 83,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Everly',
    id: 84,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Anna',
    id: 85,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Caroline',
    id: 86,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Nova',
    id: 87,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Genesis',
    id: 88,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Emilia',
    id: 89,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Kennedy',
    id: 90,
    profileImage: require('../../assets/images/default_profile.png'),
  },

  {
    firstName: 'Samantha',
    id: 91,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Maya',
    id: 92,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Willow',
    id: 93,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Kinsley',
    id: 94,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Naomi',
    id: 95,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Aaliyah',
    id: 96,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Elena',
    id: 97,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Sarah',
    id: 98,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Ariana',
    id: 99,
    profileImage: require('../../assets/images/default_profile.png'),
  },
  {
    firstName: 'Allison',
    id: 100,
    profileImage: require('../../assets/images/default_profile.png'),
  },
];
