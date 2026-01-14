import React from 'react';
import { StyleSheet, Text, View, Image, ScrollView, TextInput, SafeAreaView } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.headerText}>Programming Languages</Text>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.scrollView}>
          <View style={styles.imageCard}><Image source={require('./assets/c.png')} style={styles.logo} /></View>
          <View style={styles.imageCard}><Image source={require('./assets/cpp.png')} style={styles.logo} /></View>
          <View style={styles.imageCard}><Image source={require('./assets/elixir.png')} style={styles.logo} /></View>
          <View style={styles.imageCard}><Image source={require('./assets/java.png')} style={styles.logo} /></View>
          <View style={styles.imageCard}><Image source={require('./assets/js.png')} style={styles.logo} /></View>
          <View style={styles.imageCard}><Image source={require('./assets/python.png')} style={styles.logo} /></View>
        </ScrollView>
        <TextInput 
          style={styles.input}
          placeholder="What is your favorite programming language from the list above?"
          placeholderTextColor="#999"
          multiline={true} 
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff', marginTop: 30 },
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  headerText: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 40, fontFamily: 'monospace' },
  scrollView: { flexGrow: 0, marginBottom: 50 },
  imageCard: { width: 150, height: 150, backgroundColor: '#eab676', justifyContent: 'center', alignItems: 'center', marginRight: 15, borderWidth: 2 },
  logo: { width: 100, height: 100, resizeMode: 'contain' },
  input: { height: 80, borderWidth: 2, borderRadius: 15, padding: 15, fontSize: 16, textAlign: 'center' },
});