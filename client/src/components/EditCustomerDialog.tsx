import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CustomerForm } from "./CustomerForm";
import type { Customer, InsertCustomer } from "@shared/schema";

interface EditCustomerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customer: Customer | null;
  onSubmit: (data: InsertCustomer) => void;
}

export function EditCustomerDialog({
  open,
  onOpenChange,
  customer,
  onSubmit,
}: EditCustomerDialogProps) {
  if (!customer) return null;

  const handleSubmit = (data: InsertCustomer) => {
    onSubmit(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Editar Cliente</DialogTitle>
        </DialogHeader>
        <CustomerForm
          initialData={{
            name: customer.name,
            cpf: customer.cpf,
            email: customer.email,
            phone: customer.phone,
            address: customer.address,
            city: customer.city,
            state: customer.state,
            cep: customer.cep,
            observations: customer.observations,
          }}
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
  );
}
