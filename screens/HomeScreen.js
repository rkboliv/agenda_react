import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  StyleSheet, 
  Alert 
} from 'react-native';
import { api } from '../services/api.js';
import CompromissoItem from '../components/CompromissoItem.js';
import CompromissoForm from '../components/CompromissoForm.js';

const HomeScreen = () => {
  const [compromissos, setCompromissos] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [compromissoEditando, setCompromissoEditando] = useState(null);

  useEffect(() => {
    carregarCompromissos();
  }, []);

  const carregarCompromissos = async () => {
    try {
      const dados = await api.getCompromissos();
      // Ordenar por data e hora
      const ordenados = dados.sort((a, b) => {
        const dataA = new Date(`${a.data}T${a.hora}`);
        const dataB = new Date(`${b.data}T${b.hora}`);
        return dataA - dataB;
      });
      setCompromissos(ordenados);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os compromissos');
    }
  };

  const handleCriarCompromisso = async (novoCompromisso) => {
    try {
      await api.createCompromisso(novoCompromisso);
      carregarCompromissos();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível criar o compromisso');
    }
  };

  const handleEditarCompromisso = async (compromissoAtualizado) => {
    try {
      await api.updateCompromisso(compromissoEditando.id, compromissoAtualizado);
      setCompromissoEditando(null);
      carregarCompromissos();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar o compromisso');
    }
  };

  const handleExcluirCompromisso = (id) => {
    Alert.alert(
      'Confirmar exclusão',
      'Tem certeza que deseja excluir este compromisso?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Excluir', 
          style: 'destructive',
          onPress: async () => {
            try {
              await api.deleteCompromisso(id);
              carregarCompromissos();
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível excluir o compromisso');
            }
          }
        }
      ]
    );
  };

  const handleAlterarStatus = async (compromisso) => {
    const statusOptions = ['pendente', 'agendado', 'concluído'];
    const currentIndex = statusOptions.indexOf(compromisso.status);
    const nextIndex = (currentIndex + 1) % statusOptions.length;
    const novoStatus = statusOptions[nextIndex];
    
    try {
      await api.updateCompromisso(compromisso.id, { ...compromisso, status: novoStatus });
      carregarCompromissos();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível alterar o status');
    }
  };

  const abrirModalEdicao = (compromisso) => {
    setCompromissoEditando(compromisso);
    setModalVisible(true);
  };

  const fecharModal = () => {
    setModalVisible(false);
    setCompromissoEditando(null);
  };

  const handleSubmit = (compromisso) => {
    if (compromissoEditando) {
      handleEditarCompromisso(compromisso);
    } else {
      handleCriarCompromisso(compromisso);
    }
  };

  return (
    <View style={styles.container}>
      {compromissos.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Nenhum compromisso agendado</Text>
          <Text style={styles.emptySubtext}>
            Toque no botão "+" para adicionar um novo compromisso
          </Text>
        </View>
      ) : (
        <FlatList
          data={compromissos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CompromissoItem
              item={item}
              onEdit={abrirModalEdicao}
              onDelete={handleExcluirCompromisso}
              onToggleStatus={handleAlterarStatus}
            />
          )}
          contentContainerStyle={styles.list}
        />
      )}
      
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
      
      <CompromissoForm
        visible={modalVisible}
        onClose={fecharModal}
        onSubmit={handleSubmit}
        initialData={compromissoEditando}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  list: {
    padding: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#888',
    marginBottom: 10,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#aaa',
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  fabText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default HomeScreen;