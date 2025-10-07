import mongoose, { Schema, Document } from 'mongoose';
import { z } from 'zod';

// Schema de validação Zod
export const customerSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  cpf: z.string().optional(),
  email: z.string().email('Email inválido').optional().or(z.literal('')),
  phone: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  cep: z.string().optional(),
  observations: z.string().optional(),
});

export const insertCustomerSchema = customerSchema;

export type InsertCustomer = z.infer<typeof insertCustomerSchema>;

// Interface do documento MongoDB
export interface ICustomer extends Document {
  _id: string;
  name: string;
  cpf?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  cep?: string;
  observations?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Schema do Mongoose
const customerMongooseSchema = new Schema<ICustomer>({
  name: { type: String, required: true },
  cpf: { type: String },
  email: { type: String },
  phone: { type: String },
  address: { type: String },
  city: { type: String },
  state: { type: String },
  cep: { type: String },
  observations: { type: String },
}, {
  timestamps: true,
});

// Modelo do Mongoose
export const Customer = mongoose.model<ICustomer>('Customer', customerMongooseSchema);

// Tipo para compatibilidade com o código existente
export type Customer = ICustomer;