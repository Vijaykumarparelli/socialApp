import { SafeAreaView } from 'react-native-safe-area-context';
import UserPosts from '../../components/UserPosts';

function Home() {
  return (
    <SafeAreaView>
      <UserPosts />
    </SafeAreaView>
  );
}

export default Home;
