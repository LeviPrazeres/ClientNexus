import { useState } from "react";
import { EditCustomerDialog } from "../EditCustomerDialog";
import { Button } from "@/components/ui/button";
import type { Customer } from "@shared/schema";

const mockCustomer: Customer = {
  id: "1",
  name: "João Silva",
  cpf: "123.456.789-00",
  email: "joao.silva@email.com",
  phone: "(11) 98765-4321",
  address: "Rua das Flores, 123",
  city: "São Paulo",
  state: "SP",
  cep: "01234-567",
  observations: "Cliente VIP",
};

export default function EditCustomerDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setOpen(true)}>
        Open Edit Dialog
      </Button>
      <EditCustomerDialog
        open={open}
        onOpenChange={setOpen}
        customer={mockCustomer}
        onSubmit={(data) => {
          console.log("Updated customer:", data);
          setOpen(false);
        }}
      />
    </div>
  );
}
