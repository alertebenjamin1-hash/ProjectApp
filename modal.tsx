import { StatusBar } from 'expo-status-bar';
import { Platform, StyleSheet, Image, ScrollView, Dimensions, Button, TextInput, KeyboardAvoidingView, View as RNView } from 'react-native';
import { Text, View } from '@/components/Themed';
import { useLocalSearchParams } from 'expo-router';
import { Video } from 'expo-av';
import { useAuth } from "./authContext";
import { useState } from 'react';

const screenWidth = Dimensions.get('window').width;

// Vidéo = 50% de la largeur
const videoWidth = screenWidth * 0.5;
const videoHeight = videoWidth * (9 / 16); // ratio 16:9

// Image = taille intermédiaire (~65% de la largeur)
const imageWidth = screenWidth * 0.65;
const imageHeight = imageWidth * 0.55;

export default function ModalScreen() {
  const { id, title, image, description, season, director, episodes } = useLocalSearchParams();

  const { connected } = useAuth();
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<string[]>([]);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#fff" }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.screen}>
        <View style={styles.container}>
          <Text style={styles.bigTitle}>Détails de la série</Text>

          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>Réalisé par {director}</Text>

          <Image style={styles.affiche} source={{ uri: image.toString() }} />

          <Text style={styles.description}>Description: {description}</Text>

          <Text style={styles.sectionTitle}>Liste des épisodes :</Text>

          <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
        </View>

        <View style={styles.videoContainer}>
          <Text style={styles.sectionTitle}>Lecture :</Text>

          <Video
            source={require('../assets/videos/anathema.mp4')}
            useNativeControls
            style={{ width: videoWidth, height: videoHeight, borderRadius: 10 }}
          />
        </View>

        {connected && (
          <View style={{ width: "90%", marginTop: 20, alignItems: "flex-start" }}>
            <Text style={styles.sectionTitle}>Commentaires :</Text>

            <TextInput
              placeholder="Écris un commentaire..."
              placeholderTextColor="#999"
              style={{
                backgroundColor: "#222",
                color: "white",
                padding: 10,
                borderRadius: 8,
                marginBottom: 10,
                width: "100%",
              }}
              value={comment}
              onChangeText={setComment}
            />

            <Button
              title="Post"
              onPress={() => {
                if (comment.trim().length === 0) return;
                setComments(prev => [...prev, comment]);
                setComment("");
                console.log(comments);
              }}
            />

            <RNView style={{ marginTop: 10 }}>
              {comments.map((c, i) => (
                <Text key={i} style={{ color: "black", marginBottom: 6 }}>
                  • {c}
                </Text>
              ))}
            </RNView>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    alignItems: "center",
    paddingBottom: 40,
    backgroundColor: "#fff",
  },
  container: {
    alignItems: 'center',
    width: "90%",
  },
  bigTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    marginVertical: 15,
    textAlign: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 5,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 18,
    fontStyle: 'italic',
    marginBottom: 15,
    textAlign: "center",
  },
  description: {
    fontSize: 26,
    textAlign: "center",
    marginVertical: 15,
  },
  affiche: {
    width: 600,
    height: 400,
    borderRadius: 10,
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 10,
    textAlign: "center",
  },
  episodeText: {
    fontSize: 16,
    marginVertical: 2,
    textAlign: "center",
  },
  videoContainer: {
    width: "100%",
    alignItems: "center",
    paddingTop: 20,
  },
});
