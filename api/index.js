import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Conectar ao MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Conectado ao MongoDB Atlas');
  } catch (error) {
    console.warn('Erro ao conectar MongoDB:', error.message);
  }
};

// Schema do Customer
const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  cpf: { type: String, default: '' },
  email: { type: String, default: '' },
  phone: { type: String, default: '' },
  address: { type: String, default: '' },
  city: { type: String, default: '' },
  state: { type: String, default: '' },
  cep: { type: String, default: '' },
  observations: { type: String, default: '' }
}, {
  timestamps: true
});

const Customer = mongoose.model('Customer', customerSchema);

// Rotas da API
app.get('/api/customers', async (req, res) => {
  try {
    const customers = await Customer.find();
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/customers', async (req, res) => {
  try {
    const customer = new Customer(req.body);
    await customer.save();
    res.status(201).json(customer);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/customers/:id', async (req, res) => {
  try {
    const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!customer) {
      return res.status(404).json({ error: 'Cliente não encontrado' });
    }
    res.json(customer);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/customers/:id', async (req, res) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    if (!customer) {
      return res.status(404).json({ error: 'Cliente não encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Rota para servir o frontend
app.get('*', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ClientNexus - Sistema de Gestão de Clientes</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            margin: 0;
            padding: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            overflow: hidden;
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 2rem;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 2.5rem;
            font-weight: 700;
        }
        .header p {
            margin: 0.5rem 0 0 0;
            opacity: 0.9;
            font-size: 1.1rem;
        }
        .content {
            padding: 2rem;
        }
        .tabs {
            display: flex;
            border-bottom: 2px solid #e5e7eb;
            margin-bottom: 2rem;
        }
        .tab {
            padding: 1rem 2rem;
            cursor: pointer;
            border: none;
            background: none;
            font-size: 1rem;
            font-weight: 500;
            color: #6b7280;
            transition: all 0.2s;
        }
        .tab.active {
            color: #667eea;
            border-bottom: 2px solid #667eea;
        }
        .tab-content {
            display: none;
        }
        .tab-content.active {
            display: block;
        }
        .form-group {
            margin-bottom: 1.5rem;
        }
        .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 500;
            color: #374151;
        }
        .form-group input, .form-group textarea {
            width: 100%;
            padding: 0.75rem;
            border: 2px solid #e5e7eb;
            border-radius: 8px;
            font-size: 1rem;
            transition: border-color 0.2s;
        }
        .form-group input:focus, .form-group textarea:focus {
            outline: none;
            border-color: #667eea;
        }
        .btn {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: 500;
            cursor: pointer;
            transition: transform 0.2s;
        }
        .btn:hover {
            transform: translateY(-2px);
        }
        .btn-danger {
            background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
        }
        .btn-secondary {
            background: linear-gradient(135deg, #6b7280 0%, #4b5563 100%);
        }
        .table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 1rem;
        }
        .table th, .table td {
            padding: 1rem;
            text-align: left;
            border-bottom: 1px solid #e5e7eb;
        }
        .table th {
            background: #f9fafb;
            font-weight: 600;
            color: #374151;
        }
        .table tr:hover {
            background: #f9fafb;
        }
        .status {
            padding: 0.5rem 1rem;
            border-radius: 20px;
            font-size: 0.875rem;
            font-weight: 500;
        }
        .status.success {
            background: #d1fae5;
            color: #065f46;
        }
        .status.error {
            background: #fee2e2;
            color: #991b1b;
        }
        .loading {
            text-align: center;
            padding: 2rem;
            color: #6b7280;
        }
        .empty {
            text-align: center;
            padding: 3rem;
            color: #6b7280;
        }
        .empty svg {
            width: 64px;
            height: 64px;
            margin-bottom: 1rem;
            opacity: 0.5;
        }
        @media (max-width: 768px) {
            .container {
                margin: 0;
                border-radius: 0;
            }
            .header {
                padding: 1.5rem;
            }
            .header h1 {
                font-size: 2rem;
            }
            .content {
                padding: 1rem;
            }
            .tabs {
                flex-direction: column;
            }
            .tab {
                padding: 0.75rem 1rem;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>ClientNexus</h1>
            <p>Sistema de Gestão de Clientes</p>
        </div>
        
        <div class="content">
            <div class="tabs">
                <button class="tab active" onclick="showTab('cadastro')">Cadastro</button>
                <button class="tab" onclick="showTab('clientes')">Clientes</button>
            </div>
            
            <div id="cadastro" class="tab-content active">
                <h2>Cadastrar Novo Cliente</h2>
                <form id="customerForm">
                    <div class="form-group">
                        <label for="name">Nome Completo *</label>
                        <input type="text" id="name" name="name" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="cpf">CPF</label>
                        <input type="text" id="cpf" name="cpf">
                    </div>
                    
                    <div class="form-group">
                        <label for="email">E-mail</label>
                        <input type="email" id="email" name="email">
                    </div>
                    
                    <div class="form-group">
                        <label for="phone">Telefone</label>
                        <input type="text" id="phone" name="phone">
                    </div>
                    
                    <div class="form-group">
                        <label for="address">Endereço</label>
                        <input type="text" id="address" name="address">
                    </div>
                    
                    <div class="form-group">
                        <label for="city">Cidade</label>
                        <input type="text" id="city" name="city">
                    </div>
                    
                    <div class="form-group">
                        <label for="state">Estado</label>
                        <input type="text" id="state" name="state">
                    </div>
                    
                    <div class="form-group">
                        <label for="cep">CEP</label>
                        <input type="text" id="cep" name="cep">
                    </div>
                    
                    <div class="form-group">
                        <label for="observations">Observações</label>
                        <textarea id="observations" name="observations" rows="3"></textarea>
                    </div>
                    
                    <button type="submit" class="btn">Cadastrar Cliente</button>
                </form>
            </div>
            
            <div id="clientes" class="tab-content">
                <h2>Lista de Clientes</h2>
                <div id="customersList">
                    <div class="loading">Carregando clientes...</div>
                </div>
            </div>
        </div>
    </div>

    <script>
        let customers = [];
        let editingCustomer = null;

        // Mostrar aba
        function showTab(tabName) {
            // Esconder todas as abas
            document.querySelectorAll('.tab-content').forEach(tab => {
                tab.classList.remove('active');
            });
            document.querySelectorAll('.tab').forEach(tab => {
                tab.classList.remove('active');
            });
            
            // Mostrar aba selecionada
            document.getElementById(tabName).classList.add('active');
            event.target.classList.add('active');
            
            // Carregar clientes se for a aba de clientes
            if (tabName === 'clientes') {
                loadCustomers();
            }
        }

        // Carregar clientes
        async function loadCustomers() {
            try {
                const response = await fetch('/api/customers');
                customers = await response.json();
                renderCustomers();
            } catch (error) {
                console.error('Erro ao carregar clientes:', error);
                document.getElementById('customersList').innerHTML = 
                    '<div class="status error">Erro ao carregar clientes</div>';
            }
        }

        // Renderizar clientes
        function renderCustomers() {
            const container = document.getElementById('customersList');
            
            if (customers.length === 0) {
                container.innerHTML = '<div class="empty">Nenhum cliente cadastrado</div>';
                return;
            }
            
            const table = \`
                <table class="table">
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>E-mail</th>
                            <th>Telefone</th>
                            <th>Cidade</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        \${customers.map(customer => \`
                            <tr>
                                <td>\${customer.name}</td>
                                <td>\${customer.email || '-'}</td>
                                <td>\${customer.phone || '-'}</td>
                                <td>\${customer.city || '-'}</td>
                                <td>
                                    <button class="btn btn-secondary" onclick="editCustomer('\${customer._id}')">Editar</button>
                                    <button class="btn btn-danger" onclick="deleteCustomer('\${customer._id}')">Excluir</button>
                                </td>
                            </tr>
                        \`).join('')}
                    </tbody>
                </table>
            \`;
            
            container.innerHTML = table;
        }

        // Cadastrar cliente
        document.getElementById('customerForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(e.target);
            const customerData = Object.fromEntries(formData.entries());
            
            try {
                const response = await fetch('/api/customers', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(customerData)
                });
                
                if (response.ok) {
                    e.target.reset();
                    alert('Cliente cadastrado com sucesso!');
                    if (editingCustomer) {
                        editingCustomer = null;
                    }
                } else {
                    throw new Error('Erro ao cadastrar cliente');
                }
            } catch (error) {
                console.error('Erro:', error);
                alert('Erro ao cadastrar cliente');
            }
        });

        // Editar cliente
        function editCustomer(id) {
            const customer = customers.find(c => c._id === id);
            if (!customer) return;
            
            editingCustomer = id;
            
            // Preencher formulário
            Object.keys(customer).forEach(key => {
                const input = document.getElementById(key);
                if (input) {
                    input.value = customer[key] || '';
                }
            });
            
            // Mudar para aba de cadastro
            showTab('cadastro');
        }

        // Excluir cliente
        async function deleteCustomer(id) {
            if (!confirm('Tem certeza que deseja excluir este cliente?')) return;
            
            try {
                const response = await fetch(\`/api/customers/\${id}\`, {
                    method: 'DELETE'
                });
                
                if (response.ok) {
                    customers = customers.filter(c => c._id !== id);
                    renderCustomers();
                    alert('Cliente excluído com sucesso!');
                } else {
                    throw new Error('Erro ao excluir cliente');
                }
            } catch (error) {
                console.error('Erro:', error);
                alert('Erro ao excluir cliente');
            }
        }

        // Carregar clientes ao iniciar
        loadCustomers();
    </script>
</body>
</html>
  `);
});

// Conectar ao banco e exportar
connectDB();

export default app;
