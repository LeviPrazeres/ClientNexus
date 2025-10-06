import { useState, useMemo } from "react";
import type { Customer, InsertCustomer } from "@shared/schema";
import { CustomerForm } from "@/components/CustomerForm";
import { CustomerTable } from "@/components/CustomerTable";
import { SearchBar } from "@/components/SearchBar";
import { DeleteConfirmDialog } from "@/components/DeleteConfirmDialog";
import { EditCustomerDialog } from "@/components/EditCustomerDialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function CustomersPage() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; customerId: string | null }>({
    open: false,
    customerId: null,
  });
  const [editDialog, setEditDialog] = useState<{ open: boolean; customer: Customer | null }>({
    open: false,
    customer: null,
  });

  const { data: customers = [], isLoading } = useQuery<Customer[]>({
    queryKey: ["/api/customers"],
  });

  const createMutation = useMutation({
    mutationFn: (data: InsertCustomer) =>
      apiRequest("POST", "/api/customers", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/customers"] });
      toast({
        title: "Sucesso!",
        description: "Cliente adicionado com sucesso.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Erro!",
        description: error.message || "Falha ao adicionar cliente.",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: InsertCustomer }) =>
      apiRequest("PUT", `/api/customers/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/customers"] });
      toast({
        title: "Sucesso!",
        description: "Cliente atualizado com sucesso.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Erro!",
        description: error.message || "Falha ao atualizar cliente.",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      apiRequest("DELETE", `/api/customers/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/customers"] });
      toast({
        title: "Sucesso!",
        description: "Cliente excluído com sucesso.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Erro!",
        description: error.message || "Falha ao excluir cliente.",
        variant: "destructive",
      });
    },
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
    createMutation.mutate(data);
  };

  const handleEditCustomer = (data: InsertCustomer) => {
    if (!editDialog.customer) return;
    updateMutation.mutate({ id: editDialog.customer.id, data });
    setEditDialog({ open: false, customer: null });
  };

  const handleDeleteCustomer = () => {
    if (!deleteDialog.customerId) return;
    deleteMutation.mutate(deleteDialog.customerId);
    setDeleteDialog({ open: false, customerId: null });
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
                <CustomerForm 
                  onSubmit={handleAddCustomer}
                  isLoading={createMutation.isPending}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="list" className="space-y-4">
            <div className="max-w-md">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
            </div>
            
            {isLoading ? (
              <Card className="p-8">
                <div className="flex items-center justify-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin text-primary" />
                  <p className="text-muted-foreground">Carregando clientes...</p>
                </div>
              </Card>
            ) : (
              <CustomerTable
                customers={filteredCustomers}
                onEdit={(customer) => setEditDialog({ open: true, customer })}
                onDelete={(id) => setDeleteDialog({ open: true, customerId: id })}
              />
            )}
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
