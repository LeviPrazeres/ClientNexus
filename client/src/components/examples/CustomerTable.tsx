import { CustomerTable } from "../CustomerTable";
import type { Customer } from "@shared/schema";

const mockCustomers: Customer[] = [
  {
    id: "1",
    name: "João Silva",
    cpf: "123.456.789-00",
    email: "joao.silva@email.com",
    phone: "(11) 98765-4321",
    address: "Rua das Flores, 123",
    city: "São Paulo",
    state: "SP",
    cep: "01234-567",
    observations: null,
  },
  {
    id: "2",
    name: "Maria Santos",
    cpf: "987.654.321-00",
    email: "maria.santos@email.com",
    phone: "(21) 99876-5432",
    address: "Av. Atlântica, 456",
    city: "Rio de Janeiro",
    state: "RJ",
    cep: "22021-001",
    observations: null,
  },
  {
    id: "3",
    name: "Pedro Costa",
    cpf: null,
    email: null,
    phone: "(31) 98765-1234",
    address: null,
    city: "Belo Horizonte",
    state: "MG",
    cep: null,
    observations: null,
  },
];

export default function CustomerTableExample() {
  return (
    <CustomerTable
      customers={mockCustomers}
      onEdit={(customer) => console.log("Edit:", customer)}
      onDelete={(id) => console.log("Delete:", id)}
    />
  );
}
