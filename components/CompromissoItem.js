import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const CompromissoItem = ({ item, onEdit, onDelete, onToggleStatus }) => {
  const getStatusColor = () => {
    switch (item.status) {
      case 'concluído': return '#4CAF50';
      case 'pendente': return '#F44336';
      case 'agendado': return '#2196F3';
      default: return '#999';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.titulo}>{item.titulo}</Text>
        <Text style={styles.anotacoes}>{item.anotacoes}</Text>
        <Text style={styles.dataHora}>
          {new Date(item.data).toLocaleDateString('pt-BR')} às {item.hora}
        </Text>
        <TouchableOpacity 
          style={[styles.status, { backgroundColor: getStatusColor() }]}
          onPress={() => onToggleStatus(item)}
        >
          <Text style={styles.statusText}>{item.status}</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.actions}>
        <TouchableOpacity 
          style={[styles.actionButton, styles.editButton]}
          onPress={() => onEdit(item)}
        >
          <Text style={styles.actionText}>Editar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.actionButton, styles.deleteButton]}
          onPress={() => onDelete(item.id)}
        >
          <Text style={styles.actionText}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
  content: {
    flex: 1,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  anotacoes: {
    color: '#666',
    marginBottom: 5,
  },
  dataHora: {
    color: '#888',
    marginBottom: 10,
  },
  status: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  actions: {
    justifyContent: 'center',
    marginLeft: 10,
  },
  actionButton: {
    padding: 8,
    borderRadius: 5,
    marginBottom: 5,
  },
  editButton: {
    backgroundColor: '#FFA500',
  },
  deleteButton: {
    backgroundColor: '#F44336',
  },
  actionText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default CompromissoItem;