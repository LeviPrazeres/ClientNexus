import { Customer, type InsertCustomer } from "@shared/schema";
import { connectDB } from "./db";
import mongoose from "mongoose";

export interface IStorage {
  getCustomer(id: string): Promise<Customer | null>;
  getAllCustomers(): Promise<Customer[]>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  updateCustomer(id: string, customer: InsertCustomer): Promise<Customer | null>;
  deleteCustomer(id: string): Promise<boolean>;
}

// Storage em memória para demonstração quando MongoDB não estiver disponível
class MemoryStorage implements IStorage {
  private customers: Customer[] = [];
  private nextId = 1;

  async getCustomer(id: string): Promise<Customer | null> {
    return this.customers.find(c => c._id === id) || null;
  }

  async getAllCustomers(): Promise<Customer[]> {
    return [...this.customers].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async createCustomer(insertCustomer: InsertCustomer): Promise<Customer> {
    const customer = {
      _id: this.nextId.toString(),
      ...insertCustomer,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as any as Customer;
    
    this.customers.push(customer);
    this.nextId++;
    return customer;
  }

  async updateCustomer(id: string, insertCustomer: InsertCustomer): Promise<Customer | null> {
    const index = this.customers.findIndex(c => c._id === id);
    if (index === -1) return null;

    this.customers[index] = {
      ...this.customers[index],
      ...insertCustomer,
      updatedAt: new Date(),
    } as any as Customer;
    return this.customers[index];
  }

  async deleteCustomer(id: string): Promise<boolean> {
    const index = this.customers.findIndex(c => c._id === id);
    if (index === -1) return false;

    this.customers.splice(index, 1);
    return true;
  }
}

export class DbStorage implements IStorage {
  private memoryStorage = new MemoryStorage();

  async getCustomer(id: string): Promise<Customer | null> {
    if (!mongoose.connection.readyState) {
      return this.memoryStorage.getCustomer(id);
    }
    
    try {
      const customer = await Customer.findById(id);
      return customer;
    } catch (error) {
      console.error('Erro ao buscar cliente:', error);
      return this.memoryStorage.getCustomer(id);
    }
  }

  async getAllCustomers(): Promise<Customer[]> {
    if (!mongoose.connection.readyState) {
      return this.memoryStorage.getAllCustomers();
    }

    try {
      const customers = await Customer.find().sort({ createdAt: -1 });
      return customers;
    } catch (error) {
      console.error('Erro ao buscar todos os clientes:', error);
      return this.memoryStorage.getAllCustomers();
    }
  }

  async createCustomer(insertCustomer: InsertCustomer): Promise<Customer> {
    if (!mongoose.connection.readyState) {
      return this.memoryStorage.createCustomer(insertCustomer);
    }

    try {
      const customer = new Customer(insertCustomer);
      const savedCustomer = await customer.save();
      return savedCustomer;
    } catch (error) {
      console.error('Erro ao criar cliente:', error);
      return this.memoryStorage.createCustomer(insertCustomer);
    }
  }

  async updateCustomer(id: string, insertCustomer: InsertCustomer): Promise<Customer | null> {
    if (!mongoose.connection.readyState) {
      return this.memoryStorage.updateCustomer(id, insertCustomer);
    }

    try {
      const customer = await Customer.findByIdAndUpdate(
        id,
        insertCustomer,
        { new: true, runValidators: true }
      );
      return customer;
    } catch (error) {
      console.error('Erro ao atualizar cliente:', error);
      return this.memoryStorage.updateCustomer(id, insertCustomer);
    }
  }

  async deleteCustomer(id: string): Promise<boolean> {
    if (!mongoose.connection.readyState) {
      return this.memoryStorage.deleteCustomer(id);
    }

    try {
      const result = await Customer.findByIdAndDelete(id);
      return !!result;
    } catch (error) {
      console.error('Erro ao deletar cliente:', error);
      return this.memoryStorage.deleteCustomer(id);
    }
  }
}

export const storage = new DbStorage();