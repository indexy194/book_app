import { StyleSheet, Text, View, Image } from 'react-native'
import { Link } from 'expo-router'
import Logo from '../assets/img/avatar.jpg'

const Home = () => {
  return (
    <View style={styles.container}>

      <Image source={Logo} style={styles.img}/>
      <Text style={styles.title}>Heading</Text>

      <Text style={{marginTop: 10, marginBottom: 30}}>Content</Text>
      
        <View style={styles.card}>
            <Text>This is a card</Text>
        </View>
        <Link href="/about" style={styles.link}>About Page</Link>
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    title: {
        fontWeight: 'bold',
        fontSize: 18
    },
    card: {
        backgroundColor: "#eee",
        padding: 20,
        borderRadius: 5,
        boxShadow: '4px 4px rgba(0,0,0,0.1)', 
        marginBottom: 10
    },
    img: {
        width: 100,
        height: 100,
        borderRadius: 5
    },
    link: {
        borderBottomWidth: 1
    }


})