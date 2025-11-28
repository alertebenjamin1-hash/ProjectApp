import { useState } from 'react';
import { StyleSheet, TextInput, Pressable } from 'react-native';
import { Text, View } from '@/components/Themed';
import { useRouter } from 'expo-router';
import { useAuth } from './authContext';

export default function ModalAccount() {
const router = useRouter();

const [user, setUser] = useState('');
const [mdp, setMdp] = useState('');
const [logged, setLogged] = useState(false);
const [error, setError] = useState('');

const { connected, setConnected } = useAuth();


function handleLogin() {
if (user === "golden" && mdp === "boy") {
    setConnected(true);
    router.back(); // close modal
} else {
    alert("Wrong credentials");
}
}

return (
    <View style={styles.container}>
    {!logged ? (
        <>
        <Text style={styles.title}>Sign in</Text>

        <TextInput
            placeholder="Username"
            placeholderTextColor="#777"
            style={styles.input}
            value={user}
            onChangeText={setUser}
        />

        <TextInput
            placeholder="Password"
            placeholderTextColor="#777"
            secureTextEntry
            style={styles.input}
            value={mdp}
            onChangeText={setMdp}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable onPress={handleLogin} style={styles.button}>
            <Text style={{ color: 'white' }}>Log in</Text>
        </Pressable>
        </>
    ) : (
        <View style={{ alignItems: 'center' }}>
        <Text style={styles.welcome}>Welcome azerty!</Text>

        <Pressable
            onPress={() => router.back()}
            style={[styles.button, { backgroundColor: '#444' }]}
        >
            <Text style={{ color: 'white' }}>Close</Text>
        </Pressable>
        </View>
    )}
    </View>
);
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9F9F9', // fond blanc doux
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },

    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#333', // texte gris foncé pour contraste doux
        marginBottom: 25,
    },

    input: {
        width: '80%',
        padding: 14,
        backgroundColor: '#EFEFEF', // gris très clair pour les champs
        borderRadius: 12,
        color: '#333',
        marginVertical: 10,
        fontSize: 16,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
    },

    button: {
        marginTop: 20,
        padding: 14,
        borderRadius: 12,
        backgroundColor: '#6C63FF', // violet doux et moderne
        width: 160,
        alignItems: 'center',
        shadowColor: '#6C63FF',
        shadowOpacity: 0.3,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 5,
    },

    error: {
        color: '#FF4D4F', // rouge doux pour erreurs
        marginTop: 5,
        fontWeight: '500',
    },

    welcome: {
        color: '#333',
        fontSize: 24,
        fontWeight: '600',
        marginBottom: 20,
    },
});
