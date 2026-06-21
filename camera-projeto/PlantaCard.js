import React from 'react';
import { View, Text, Image, Button } from 'react-native';

export default function PlantaCard({ item, onDelete }) {
  return (
    <View 
      style={{
        padding: 15,
        backgroundColor: "#ffffff", 
        marginBottom: 12,
        borderRadius: 10, 
        borderWidth: 1,
        borderColor: "#b2c7bc", 
        shadowColor: "#2d4a3e",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2, 
      }}
    >
      {}
      {item.fotoUri ? (
        <Image 
          source={{ uri: item.fotoUri }} 
          style={{ width: '100%', height: 180, borderRadius: 8, marginBottom: 10 }} 
        />
      ) : null}
      
      {}
      <Text style={{ fontWeight: 'bold', fontSize: 17, color: '#1e332a' }}>
        🌿 {item.nome}
      </Text>
      
      {}
      <Text style={{ color: '#476155', fontSize: 14, marginVertical: 6, fontStyle: 'italic' }}>
        Obs: {item.descricao || "Sem observações."}
      </Text>

      {}
      <View style={{ marginTop: 8, borderRadius: 6, overflow: 'hidden' }}>
        <Button title="Excluir Planta" color="#d9534f" onPress={() => onDelete(item.id)} />
      </View>
    </View>
  );
}