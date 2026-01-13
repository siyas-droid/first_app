import React from 'react';
import { View, Text, TextInput, Image, ScrollView, StyleSheet } from 'react-native';

export default function App() {
  return (
    <ScrollView style={styles.container}>

      

      {/* College Name */}
      <Text style={styles.title}>ABC College of Engineering</Text>

      {/* Student Login Section */}
      <View style={styles.card}>
        <Text style={styles.heading}>Student Login</Text>

        <TextInput
          placeholder="Enter Student Name"
          style={styles.input}
        />

        <TextInput
          placeholder="Enter Roll Number"
          style={styles.input}
          keyboardType="numeric"
        />
      </View>

      {/* Departments Section */}
      <View style={styles.card}>
        <Text style={styles.heading}>Departments</Text>
        <Text style={styles.text}>• Computer Engineering</Text>
        <Text style={styles.text}>• Information Technology</Text>
        <Text style={styles.text}>• Electronics & Telecommunication</Text>
        <Text style={styles.text}>• Mechanical Engineering</Text>
        <Text style={styles.text}>• Civil Engineering</Text>
      </View>

      {/* Announcements */}
      <View style={styles.card}>
        <Text style={styles.heading}>Announcements</Text>
        <Text style={styles.text}>📢 Semester exams start from 10th March</Text>
        <Text style={styles.text}>📢 Project submission deadline: 5th March</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f2f2f2',
  },
  image: {
    width: '100%',
    height: 200,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
  },
  card: {
    backgroundColor: '#ffffff',
    margin: 10,
    padding: 15,
    borderRadius: 10,
    elevation: 3,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
});