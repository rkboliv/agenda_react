import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  Button, 
  Modal, 
  StyleSheet,
  TouchableOpacity 
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

const CompromissoForm = ({ visible, onClose, onSubmit, initialData }) => {
  const [titulo, setTitulo] = useState(initialData?.titulo || '');
  const [anotacoes, setAnotacoes] = useState(initialData?.anotacoes || '');
  const [data, setData] = useState(
    initialData?.data ? new Date(initialData.data) : new Date()
  );
  const [hora, setHora] = useState(
    initialData?.hora ? new Date(`1970-01-01T${initialData.hora}`) : new Date()
  );
  const [status, setStatus] = useState(initialData?.status || 'agendado');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const handleSubmit = () => {
    const dataFormatada = data.toISOString().split('T')[0];
    const horaFormatada = hora.toTimeString().split(' ')[0].substring(0, 5);
    
    onSubmit({
      titulo,
      anotacoes,
      data: dataFormatada,
      hora: horaFormatada,
      status
    });
    
    // Limpar formulário
    if (!initialData) {
      setTitulo('');
      setAnotacoes('');
      setData(new Date());
      setHora(new Date());
      setStatus('agendado');
    }
    
    onClose();
  };

  const onDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setData(selectedDate);
    }
  };

  const onTimeChange = (event, selectedTime) => {
    setShowTimePicker(false);
    if (selectedTime) {
      setHora(selectedTime);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>
            {initialData ? 'Editar Compromisso' : 'Novo Compromisso'}
          </Text>
          
          <TextInput
            style={styles.input}
            placeholder="Título"
            value={titulo}
            onChangeText={setTitulo}
          />
          
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Anotações"
            value={anotacoes}
            onChangeText={setAnotacoes}
            multiline
          />
          
          <TouchableOpacity 
            style={styles.input} 
            onPress={() => setShowDatePicker(true)}
          >
            <Text>Data: {data.toLocaleDateString('pt-BR')}</Text>
          </TouchableOpacity>
          
          {showDatePicker && (
            <DateTimePicker
              value={data}
              mode="date"
              display="default"
              onChange={onDateChange}
            />
          )}
          
          <TouchableOpacity 
            style={styles.input} 
            onPress={() => setShowTimePicker(true)}
          >
            <Text>Hora: {hora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</Text>
          </TouchableOpacity>
          
          {showTimePicker && (
            <DateTimePicker
              value={hora}
              mode="time"
              display="default"
              onChange={onTimeChange}
            />
          )}
          
          <View style={styles.statusContainer}>
            <Text>Status:</Text>
            <View style={styles.statusOptions}>
              {['pendente', 'agendado', 'concluído'].map(option => (
                <TouchableOpacity
                  key={option}
                  style={[
                    styles.statusOption,
                    status === option && styles.statusSelected
                  ]}
                  onPress={() => setStatus(option)}
                >
                  <Text style={status === option && styles.statusTextSelected}>
                    {option.charAt(0).toUpperCase() + option.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          <View style={styles.buttonContainer}>
            <Button title="Cancelar" onPress={onClose} color="#999" />
            <Button 
              title={initialData ? "Atualizar" : "Salvar"} 
              onPress={handleSubmit} 
              disabled={!titulo.trim()}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '90%',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  statusContainer: {
    marginBottom: 15,
  },
  statusOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  statusOption: {
    padding: 8,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  statusSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  statusTextSelected: {
    color: 'white',
    fontWeight: 'bold',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default CompromissoForm;