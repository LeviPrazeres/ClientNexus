import { useState } from "react";
import type { Customer } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";

interface CustomerTableProps {
  customers: Customer[];
  onEdit: (customer: Customer) => void;
  onDelete: (id: string) => void;
}

export function CustomerTable({ customers, onEdit, onDelete }: CustomerTableProps) {
  if (customers.length === 0) {
    return (
      <Card className="p-8">
        <p className="text-center text-muted-foreground">
          Nenhum cliente cadastrado ainda.
        </p>
      </Card>
    );
  }

  return (
    <>
      <div className="hidden md:block">
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>CPF</TableHead>
                <TableHead>Cidade/Estado</TableHead>
                <TableHead>Telefone</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer._id} className="hover-elevate hover-dark-text" data-testid={`row-customer-${customer._id}`}>
                  <TableCell className="font-medium" data-testid={`text-name-${customer._id}`}>
                    {customer.name}
                  </TableCell>
                  <TableCell data-testid={`text-cpf-${customer._id}`}>
                    {customer.cpf || "-"}
                  </TableCell>
                  <TableCell data-testid={`text-location-${customer._id}`}>
                    {customer.city && customer.state 
                      ? `${customer.city}/${customer.state}` 
                      : customer.city || customer.state || "-"}
                  </TableCell>
                  <TableCell data-testid={`text-phone-${customer._id}`}>
                    {customer.phone || "-"}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="bg-chart-4 text-white hover:bg-chart-4"
                        onClick={() => onEdit(customer)}
                        data-testid={`button-edit-${customer._id}`}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="bg-destructive text-destructive-foreground hover:bg-destructive"
                        onClick={() => onDelete(customer._id)}
                        data-testid={`button-delete-${customer._id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="md:hidden space-y-4">
        {customers.map((customer) => (
          <Card key={customer._id} className="p-4" data-testid={`card-customer-${customer._id}`}>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Nome</p>
                <p className="font-medium" data-testid={`text-name-${customer._id}`}>{customer.name}</p>
              </div>
              {customer.cpf && (
                <div>
                  <p className="text-sm text-muted-foreground">CPF</p>
                  <p data-testid={`text-cpf-${customer._id}`}>{customer.cpf}</p>
                </div>
              )}
              {customer.email && (
                <div>
                  <p className="text-sm text-muted-foreground">E-mail</p>
                  <p data-testid={`text-email-${customer._id}`}>{customer.email}</p>
                </div>
              )}
              {customer.phone && (
                <div>
                  <p className="text-sm text-muted-foreground">Telefone</p>
                  <p data-testid={`text-phone-${customer._id}`}>{customer.phone}</p>
                </div>
              )}
              {(customer.city || customer.state) && (
                <div>
                  <p className="text-sm text-muted-foreground">Localização</p>
                  <p data-testid={`text-location-${customer._id}`}>
                    {customer.city && customer.state 
                      ? `${customer.city}/${customer.state}` 
                      : customer.city || customer.state}
                  </p>
                </div>
              )}
              {customer.cep && (
                <div>
                  <p className="text-sm text-muted-foreground">CEP</p>
                  <p data-testid={`text-cep-${customer._id}`}>{customer.cep}</p>
                </div>
              )}
              <div className="flex gap-2 pt-2">
                <Button
                  size="sm"
                  className="flex-1 bg-chart-4 text-white hover:bg-chart-4"
                  onClick={() => onEdit(customer)}
                  data-testid={`button-edit-${customer._id}`}
                >
                  <Pencil className="w-4 h-4 mr-2" />
                  Editar
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  className="flex-1"
                  onClick={() => onDelete(customer._id)}
                  data-testid={`button-delete-${customer._id}`}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Excluir
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
