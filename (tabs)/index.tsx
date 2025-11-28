import { StyleSheet, Image } from 'react-native';

import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';
export default function TabOneScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenue sur Netflix 2</Text>
      <Image style={styles.logo} source={require('../../assets/images/Logonetflix.png')} />
    </View>
  );  
}

const styles = StyleSheet.create({
  logo: {
    width: 700, 
    height: 200 
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
