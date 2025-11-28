import { StyleSheet, Image, ScrollView, TextInput } from 'react-native';
import { Text, View } from '@/components/Themed';
import { Link } from 'expo-router';
import { useState, useEffect } from 'react';

type Serie = {
  id: number,
  title: string,
  description: string,
  director: string,
  nbEpisodes: number,
  season: number,
  image: string,
  episodesInfos: {
    id: number,
    title: string,
    duration: number,
    views: number,
    serieId: number
  }[]
}

type SerieProps = {
  serie: Serie
}

const SerieCard = ({ serie }: SerieProps) => {
  return (
    <View style={styles.card}>
      <Image style={styles.affiche} source={{ uri: serie.image }} />

      <Text numberOfLines={1} style={styles.cardTitle}>
        {serie.title}
      </Text>

      <Link
        href={{
          pathname: "/modal",
          params: {
            id: serie.id,
            title: serie.title,
            image: serie.image,
            description: serie.description,
            season: serie.season,
            director: serie.director,
            episodes: ["Episode 1", "Episode 2", "Episode 3", "Episode 4"]
          }
        }}
        style={styles.button}
      >
        Voir plus
      </Link>
    </View>
  );
};

export default function TabTwoScreen() {

  const [series, setSeries] = useState<Serie[]>([]);
  const [filter, setFilter] = useState('');
  const [filterByPopularity, setFilterByPopularity] = useState(false);

  const getPopularity = (serie: Serie) =>
    serie.episodesInfos?.reduce((acc, ep) => acc + ep.views, 0) || 0;

  useEffect(() => {
    const fetchData = async () => {
      const reponse = await fetch("http://72.61.102.58:3000/series");
      const data = await reponse.json();
      setSeries(data);
    };

    fetchData();
  }, []);

  let filteredSeries = series.filter(s =>
    s.title.toLowerCase().includes(filter.toLowerCase())
  );

  if (filterByPopularity) {
    filteredSeries = [...filteredSeries].sort(
      (a, b) => getPopularity(b) - getPopularity(a)
    );
  }

  return (
    <ScrollView>
      <Text style={styles.title}>Séries du moment</Text>

      <TextInput
        style={styles.input}
        placeholder="Filter by title..."
        placeholderTextColor="#888"
        value={filter}
        onChangeText={setFilter}
      />

      <Text
        style={{
          ...styles.buttonFilter,
          backgroundColor: filterByPopularity ? "#174a75" : "#2e78b7"
        }}
        onPress={() => setFilterByPopularity(!filterByPopularity)}
      >
        Trier par popularité
      </Text>

      {/* GRID 4 PAR LIGNE */}
      <View style={styles.grid}>
        {filteredSeries.map((s) => (
          <SerieCard key={s.id} serie={s} />
        ))}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },

  card: {
    width: '24%',            // 4 cartes par ligne
    backgroundColor: '#111',
    marginVertical: 10,
    borderRadius: 8,
    padding: 6,
    alignItems: 'center',
  },

  cardTitle: {
    color: 'white',
    fontSize: 18,
    textAlign: 'center',
    marginVertical: 5,
    fontWeight: 'bold'
  },

  affiche: {
    width: '100%',
    height: 250,
    borderRadius: 6,
  },

  button: {
    backgroundColor: '#2e78b7',
    fontSize: 14,
    color: 'white',
    padding: 5,
    marginTop: 5,
    borderRadius: 5,
    width: '100%',
    textAlign: 'center',
  },

  buttonFilter: {
    backgroundColor: '#2e78b7',
    fontSize: 16,
    color: 'white',
    padding: 10,
    margin: 10,
    borderRadius: 5,
    width: 200,
    textAlign: 'center',
    alignSelf: 'center'
  },

  input: {
    width: 250,
    padding: 10,
    backgroundColor: '#222',
    color: 'white',
    borderRadius: 8,
    marginVertical: 10,
    alignSelf: 'center',
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    alignSelf: 'center',
    marginTop: 10,
  }
});
