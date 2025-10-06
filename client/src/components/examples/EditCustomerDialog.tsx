import { useState } from "react";
import { EditCustomerDialog } from "../EditCustomerDialog";
import { Button } from "@/components/ui/button";
import type { Customer } from "@shared/schema";

const mockCustomer: Customer = {
  id: "1",
  name: "João Silva",
  email: "joao.silva@email.com",
  phone: "(11) 98765-4321",
  address: "São Paulo, SP",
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
