import { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library'; // Importação exigida no slide!
import { createTable, addPlanta, getPlantas, deletePlanta } from './database';
import PlantaCard from './PlantaCard';

export default function App() {
  const [nomePlanta, setNomePlanta] = useState("");
  const [descricao, setDescricao] = useState("");
  const [plantas, setPlantas] = useState([]);

  const [permissao, requestPermission] = useCameraPermissions();
  const [cameraRef, setCameraRef] = useState(null);
  const [cameraType, setCameraType] = useState('back');

  useEffect(() => {
    async function iniciarBancoEDispositivos() {
      await createTable();
      await carregarLista();
      
      if (!permissao || !permissao.granted) {
        await requestPermission();
      }
    }
    iniciarBancoEDispositivos();
  }, []);

  const carregarLista = async () => {
    const dados = await getPlantas();
    setPlantas(dados);
  };

  
  const salvarFotoNaGaleria = async (photo) => {
    const { status } = await MediaLibrary.requestPermissionsAsync();
    if (status === 'granted') {
      await MediaLibrary.createAssetAsync(photo.uri);
      console.log('Foto salva na galeria com sucesso!');
    } else {
      console.log('Permissão negada para salvar na galeria do dispositivo.');
    }
  };

  const handleSalvar = async () => {
    if (!nomePlanta.trim()) {
      alert("Por favor, insira o nome da planta.");
      return;
    }

    try {
      let fotoUri = "";
      if (cameraRef) {
        const photo = await cameraRef.takePictureAsync();
        fotoUri = photo.uri;
        

        await salvarFotoNaGaleria(photo);
      }

      await addPlanta(nomePlanta, descricao, fotoUri);
      setNomePlanta("");
      setDescricao("");
      await carregarLista();
    } catch (error) {
      console.error("Erro ao salvar:", error.message);
    }
  };

  const handleExcluir = async (id) => {
    await deletePlanta(id);
    await carregarLista();
  };

  const trocarCamera = () => {
    setCameraType(current => (current === 'back' ? 'front' : 'back'));
  };

  if (!permissao) {
    return <View />;
  }

  if (!permissao.granted) {
    return (
      <View style={styles.centerContainer}>
        <Text style={{ textAlign: 'center', marginBottom: 15, fontSize: 16, color: "#1e332a" }}>
          Você precisa de permissão para visualizar a câmera.
        </Text>
        <Button onPress={requestPermission} title="Conceder permissão" color="#2d4a3e" />
      </View>
    );
  }

  return (
    <View style={{ backgroundColor: "#f0f4f1", flex: 1, paddingHorizontal: 15 }}>
      
      <Text style={{ textAlign: "center", fontWeight: "bold", marginTop: 50, fontSize: 24, color: "#1e332a" }}>
        🌱 BioTracker
      </Text>
      <Text style={{ textAlign: "center", fontSize: 14, color: "#476155", marginBottom: 15, fontWeight: "500" }}>
        Catálogo Digital de Plantas
      </Text>
      
      <View style={{ width: '100%', height: 180, marginBottom: 15, borderRadius: 12, overflow: 'hidden', borderWidth: 2, borderColor: "#2d4a3e", backgroundColor: '#000' }}>
        <CameraView
          style={{ flex: 1 }}
          ref={(ref) => setCameraRef(ref)}
          facing={cameraType}
        >
          <View style={{ flex: 1, backgroundColor: 'transparent', flexDirection: 'row', margin: 12 }}>
            <TouchableOpacity 
              style={{ alignSelf: 'flex-end', padding: 8, backgroundColor: 'rgba(45, 74, 62, 0.85)', borderRadius: 6 }} 
              onPress={trocarCamera}
            >
              <Text style={{ color: 'white', fontSize: 12, fontWeight: 'bold' }}>🔄 Alternar Câmera</Text>
            </TouchableOpacity>
          </View>
        </CameraView>
      </View>

      <TextInput 
        placeholder="Nome ou Espécie da planta" 
        value={nomePlanta} 
        onChangeText={setNomePlanta}
        placeholderTextColor="#7a9485"
        style={{ 
          backgroundColor: "#ffffff", 
          borderWidth: 1, 
          borderColor: "#b2c7bc", 
          marginBottom: 10, 
          padding: 12, 
          borderRadius: 8,
          fontSize: 15,
          color: "#1e332a",
        }} 
      />

      <TextInput 
        placeholder="Descrição do ambiente / observações" 
        value={descricao} 
        onChangeText={setDescricao} 
        placeholderTextColor="#7a9485"
        style={{ 
          backgroundColor: "#ffffff", 
          borderWidth: 1, 
          borderColor: "#b2c7bc", 
          marginBottom: 18, 
          padding: 12, 
          borderRadius: 8,
          fontSize: 15,
          color: "#1e332a",
        }} 
      />

      <TouchableOpacity 
        onPress={handleSalvar}
        style={{
          backgroundColor: "#2d4a3e",
          paddingVertical: 14,
          borderRadius: 8,
          alignItems: "center",
          shadowColor: "#2d4a3e",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.2,
          shadowRadius: 3,
          elevation: 2
        }}
      >
        <Text style={{ color: "#ffffff", fontSize: 16, fontWeight: "bold" }}>
          📸 Tirar Foto e Salvar Planta
        </Text>
      </TouchableOpacity>

      <Text style={{ fontWeight: 'bold', fontSize: 16, marginTop: 25, marginBottom: 10, color: '#1e332a' }}>
        Suas plantas catalogadas:
      </Text>

      <FlatList
        data={plantas}
        renderItem={({ item }) => <PlantaCard item={item} onDelete={handleExcluir} />}
        keyExtractor={(item) => String(item.id)} 
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f0f4f1'
  }
});