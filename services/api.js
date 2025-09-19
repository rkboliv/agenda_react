import AsyncStorage from '@react-native-async-storage/async-storage';

// Simulação de API usando AsyncStorage
const COMPROMISSOS_KEY = '@compromissos';

export const api = {
  // GET - Buscar todos os compromissos
  async getCompromissos() {
    try {
      const jsonValue = await AsyncStorage.getItem(COMPROMISSOS_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
      console.error('Erro ao buscar compromissos:', e);
      return [];
    }
  },

  // POST - Criar novo compromisso
  async createCompromisso(compromisso) {
    try {
      const compromissos = await this.getCompromissos();
      const novoCompromisso = {
        ...compromisso,
        id: Date.now().toString(), // ID único baseado no timestamp
      };
      compromissos.push(novoCompromisso);
      await AsyncStorage.setItem(COMPROMISSOS_KEY, JSON.stringify(compromissos));
      return novoCompromisso;
    } catch (e) {
      console.error('Erro ao criar compromisso:', e);
      throw e;
    }
  },

  // PUT - Atualizar compromisso
  async updateCompromisso(id, compromissoAtualizado) {
    try {
      const compromissos = await this.getCompromissos();
      const index = compromissos.findIndex(c => c.id === id);
      
      if (index !== -1) {
        compromissos[index] = { ...compromissos[index], ...compromissoAtualizado };
        await AsyncStorage.setItem(COMPROMISSOS_KEY, JSON.stringify(compromissos));
        return compromissos[index];
      }
      
      return null;
    } catch (e) {
      console.error('Erro ao atualizar compromisso:', e);
      throw e;
    }
  },

  // DELETE - Remover compromisso
  async deleteCompromisso(id) {
    try {
      const compromissos = await this.getCompromissos();
      const novosCompromissos = compromissos.filter(c => c.id !== id);
      await AsyncStorage.setItem(COMPROMISSOS_KEY, JSON.stringify(novosCompromissos));
      return true;
    } catch (e) {
      console.error('Erro ao deletar compromisso:', e);
      throw e;
    }
  }
};