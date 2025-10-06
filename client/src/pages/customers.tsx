import { useState, useMemo } from "react";
import type { Customer, InsertCustomer } from "@shared/schema";
import { CustomerForm } from "@/components/CustomerForm";
import { CustomerTable } from "@/components/CustomerTable";
import { SearchBar } from "@/components/SearchBar";
import { DeleteConfirmDialog } from "@/components/DeleteConfirmDialog";
import { EditCustomerDialog } from "@/components/EditCustomerDialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function CustomersPage() {
  const { toast } = useToast();
  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: "1",
      name: "João Silva",
      email: "joao.silva@email.com",
      phone: "(11) 98765-4321",
      address: "São Paulo, SP",
      observations: "Cliente desde 2023",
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
      email: "pedro@email.com",
      phone: "(31) 98765-1234",
      address: "Belo Horizonte, MG",
      observations: null,
    },
  ]);
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; customerId: string | null }>({
    open: false,
    customerId: null,
  });
  const [editDialog, setEditDialog] = useState<{ open: boolean; customer: Customer | null }>({
    open: false,
    customer: null,
  });

  const filteredCustomers = useMemo(() => {
    if (!searchQuery.trim()) return customers;
    
    const query = searchQuery.toLowerCase();
    return customers.filter(
      (customer) =>
        customer.name.toLowerCase().includes(query) ||
        customer.email?.toLowerCase().includes(query)
    );
  }, [customers, searchQuery]);

  const handleAddCustomer = (data: InsertCustomer) => {
    const newCustomer: Customer = {
      id: Date.now().toString(),
      name: data.name,
      email: data.email ?? null,
      phone: data.phone ?? null,
      address: data.address ?? null,
      observations: data.observations ?? null,
    };
    setCustomers([...customers, newCustomer]);
    toast({
      title: "Sucesso!",
      description: "Cliente adicionado com sucesso.",
    });
  };

  const handleEditCustomer = (data: InsertCustomer) => {
    if (!editDialog.customer) return;
    
    setCustomers(
      customers.map((c) =>
        c.id === editDialog.customer!.id ? { ...c, ...data } : c
      )
    );
    toast({
      title: "Sucesso!",
      description: "Cliente atualizado com sucesso.",
    });
  };

  const handleDeleteCustomer = () => {
    if (!deleteDialog.customerId) return;
    
    setCustomers(customers.filter((c) => c.id !== deleteDialog.customerId));
    setDeleteDialog({ open: false, customerId: null });
    toast({
      title: "Sucesso!",
      description: "Cliente excluído com sucesso.",
    });
  };

  const customerToDelete = customers.find((c) => c.id === deleteDialog.customerId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-chart-2/5">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-primary/10">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              Gerenciador de Clientes
            </h1>
          </div>
          <p className="text-muted-foreground">
            Gerencie seus clientes de forma simples e organizada
          </p>
        </div>

        <Tabs defaultValue="register" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="register" data-testid="tab-register">
              Cadastro
            </TabsTrigger>
            <TabsTrigger value="list" data-testid="tab-list">
              Lista de Clientes
            </TabsTrigger>
          </TabsList>

          <TabsContent value="register">
            <Card>
              <CardHeader>
                <CardTitle>Cadastrar Novo Cliente</CardTitle>
              </CardHeader>
              <CardContent>
                <CustomerForm onSubmit={handleAddCustomer} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="list" className="space-y-4">
            <div className="max-w-md">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
            </div>
            
            <CustomerTable
              customers={filteredCustomers}
              onEdit={(customer) => setEditDialog({ open: true, customer })}
              onDelete={(id) => setDeleteDialog({ open: true, customerId: id })}
            />
          </TabsContent>
        </Tabs>
      </div>

      <DeleteConfirmDialog
        open={deleteDialog.open}
        onOpenChange={(open) => setDeleteDialog({ open, customerId: null })}
        onConfirm={handleDeleteCustomer}
        customerName={customerToDelete?.name}
      />

      <EditCustomerDialog
        open={editDialog.open}
        onOpenChange={(open) => setEditDialog({ open, customer: null })}
        customer={editDialog.customer}
        onSubmit={handleEditCustomer}
      />
    </div>
  );
}
