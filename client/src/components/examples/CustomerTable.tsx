import { CustomerTable } from "../CustomerTable";
import type { Customer } from "@shared/schema";

const mockCustomers: Customer[] = [
  {
    id: "1",
    name: "João Silva",
    email: "joao.silva@email.com",
    phone: "(11) 98765-4321",
    address: "São Paulo, SP",
    observations: null,
  },
  {
    id: "2",
    name: "Maria Santos",
    email: "maria.santos@email.com",
    phone: "(21) 99876-5432",
    address: "Rio de Janeiro, RJ",
    observations: null,
  },
  {
    id: "3",
    name: "Pedro Costa",
    email: null,
    phone: "(31) 98765-1234",
    address: null,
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
