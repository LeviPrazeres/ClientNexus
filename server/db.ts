import mongoose from 'mongoose';

// Usar URI padrão se não estiver definida - usando MongoDB local ou em memória para testes
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/clientnexus";

export const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Conectado ao MongoDB com sucesso');
    
    // Verificar se está conectando no Atlas ou local
    if (MONGODB_URI.includes('mongodb+srv://')) {
      console.log('☁️ Conectado ao MongoDB Atlas (nuvem)');
      console.log('📊 Para visualizar os dados:');
      console.log('   1. Acesse: https://cloud.mongodb.com');
      console.log('   2. Vá em "Browse Collections"');
      console.log('   3. Banco: clientnexus');
      console.log('   4. Coleção: customers');
    } else {
      console.log('🏠 Conectado ao MongoDB Local');
      console.log('📊 Para visualizar os dados, use o MongoDB Compass:');
      console.log('   String de conexão: mongodb://localhost:27017');
      console.log('   Banco de dados: clientnexus');
      console.log('   Coleção: customers');
    }
  } catch (error) {
    console.warn('Aviso: Não foi possível conectar ao MongoDB:', (error as Error).message);
    console.log('Continuando sem banco de dados - usando dados em memória para demonstração');
  }
};

export const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    console.log('Desconectado do MongoDB');
  } catch (error) {
    console.error('Erro ao desconectar do MongoDB:', error);
  }
};