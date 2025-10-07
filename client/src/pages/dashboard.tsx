import { useState, useMemo } from "react";
import type { Customer } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  MapPin, 
  Mail, 
  Phone, 
  Calendar,
  TrendingUp,
  BarChart3,
  PieChart,
  Download,
  Filter,
  Search
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface DashboardStats {
  totalCustomers: number;
  customersThisMonth: number;
  customersByState: Record<string, number>;
  customersByCity: Record<string, number>;
  customersWithEmail: number;
  customersWithPhone: number;
  averageAge: number;
  recentCustomers: Customer[];
}

export default function DashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d' | 'all'>('30d');
  const [searchQuery, setSearchQuery] = useState("");

  const { data: customers = [], isLoading } = useQuery<Customer[]>({
    queryKey: ["/api/customers"],
  });

  const stats = useMemo((): DashboardStats => {
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    
    const customersThisMonth = customers.filter(c => 
      new Date(c.createdAt) >= thirtyDaysAgo
    ).length;

    const customersByState: Record<string, number> = {};
    const customersByCity: Record<string, number> = {};
    
    customers.forEach(customer => {
      if (customer.state) {
        customersByState[customer.state] = (customersByState[customer.state] || 0) + 1;
      }
      if (customer.city) {
        customersByCity[customer.city] = (customersByCity[customer.city] || 0) + 1;
      }
    });

    const customersWithEmail = customers.filter(c => c.email).length;
    const customersWithPhone = customers.filter(c => c.phone).length;
    
    const recentCustomers = [...customers]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);

    return {
      totalCustomers: customers.length,
      customersThisMonth,
      customersByState,
      customersByCity,
      customersWithEmail,
      customersWithPhone,
      averageAge: 0, // Placeholder
      recentCustomers
    };
  }, [customers]);

  const filteredCustomers = useMemo(() => {
    if (!searchQuery.trim()) return customers;
    
    const query = searchQuery.toLowerCase();
    return customers.filter(
      (customer) =>
        customer.name.toLowerCase().includes(query) ||
        customer.email?.toLowerCase().includes(query) ||
        customer.city?.toLowerCase().includes(query) ||
        customer.state?.toLowerCase().includes(query)
    );
  }, [customers, searchQuery]);

  const topStates = Object.entries(stats.customersByState)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5);

  const topCities = Object.entries(stats.customersByCity)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5);

  const exportData = () => {
    try {
      // Preparar dados CSV
      const csvContent = [
        ['Nome', 'Email', 'Telefone', 'Cidade', 'Estado', 'Data de Cadastro'],
        ...customers.map(c => [
          `"${c.name}"`,
          `"${c.email || ''}"`,
          `"${c.phone || ''}"`,
          `"${c.city || ''}"`,
          `"${c.state || ''}"`,
          `"${new Date(c.createdAt).toLocaleDateString('pt-BR')}"`
        ])
      ].map(row => row.join(',')).join('\n');

      // Adicionar BOM para UTF-8
      const BOM = '\uFEFF';
      const csvWithBOM = BOM + csvContent;

      // Criar blob
      const blob = new Blob([csvWithBOM], { 
        type: 'text/csv;charset=utf-8;' 
      });

      // Método 1: Tentar download direto
      if (window.navigator && window.navigator.msSaveOrOpenBlob) {
        // Internet Explorer
        window.navigator.msSaveOrOpenBlob(blob, `clientes_${new Date().toISOString().split('T')[0]}.csv`);
        toast({
          title: "Exportação concluída!",
          description: "O arquivo CSV foi baixado com sucesso.",
        });
      } else {
        // Outros navegadores
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        
        link.href = url;
        link.download = `clientes_${new Date().toISOString().split('T')[0]}.csv`;
        link.style.display = 'none';
        
        // Adicionar ao DOM
        document.body.appendChild(link);
        
        // Forçar clique
        link.click();
        
        // Limpar
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        
        toast({
          title: "Exportação concluída!",
          description: "O arquivo CSV foi baixado com sucesso.",
        });
      }
    } catch (error) {
      console.error('Erro ao exportar:', error);
      
      // Fallback: Mostrar dados em texto
      const csvContent = [
        ['Nome', 'Email', 'Telefone', 'Cidade', 'Estado', 'Data de Cadastro'],
        ...customers.map(c => [
          c.name,
          c.email || '',
          c.phone || '',
          c.city || '',
          c.state || '',
          new Date(c.createdAt).toLocaleDateString('pt-BR')
        ])
      ].map(row => row.join(',')).join('\n');
      
      // Criar elemento de texto para copiar
      const textArea = document.createElement('textarea');
      textArea.value = csvContent;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      try {
        document.execCommand('copy');
        toast({
          title: "Dados copiados!",
          description: "Os dados foram copiados para a área de transferência. Cole em um arquivo CSV.",
        });
      } catch (copyError) {
        toast({
          title: "Erro na exportação",
          description: "Não foi possível baixar o arquivo. Tente novamente.",
          variant: "destructive",
        });
      }
      
      document.body.removeChild(textArea);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-chart-2/5 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-chart-2/5">
      <div className="container mx-auto px-4 pt-20 pb-8 sm:py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 sm:p-3 rounded-xl bg-primary/10 glow-effect">
                <BarChart3 className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-4xl font-bold gradient-primary bg-clip-text text-transparent">
                  Dashboard
                </h1>
                <p className="text-muted-foreground text-sm sm:text-lg">
                  Visão geral e relatórios dos seus clientes
                </p>
              </div>
            </div>
            <Button onClick={exportData} className="gap-2 w-full sm:w-auto gradient-primary glow-effect">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Exportar Dados</span>
              <span className="sm:hidden">Exportar</span>
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
          <Card className="glass-card border-primary/20 glow-effect">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-primary">
                Total de Clientes
              </CardTitle>
              <Users className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-lg sm:text-2xl font-bold text-foreground">
                {stats.totalCustomers}
              </div>
              <p className="text-xs text-muted-foreground">
                +{stats.customersThisMonth} este mês
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card border-chart-3/20 glow-effect">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-chart-3">
                Com Email
              </CardTitle>
              <Mail className="h-3 w-3 sm:h-4 sm:w-4 text-chart-3" />
            </CardHeader>
            <CardContent>
              <div className="text-lg sm:text-2xl font-bold text-foreground">
                {stats.customersWithEmail}
              </div>
              <p className="text-xs text-muted-foreground">
                {stats.totalCustomers > 0 ? Math.round((stats.customersWithEmail / stats.totalCustomers) * 100) : 0}% do total
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card border-chart-2/20 glow-effect">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-chart-2">
                Com Telefone
              </CardTitle>
              <Phone className="h-3 w-3 sm:h-4 sm:w-4 text-chart-2" />
            </CardHeader>
            <CardContent>
              <div className="text-lg sm:text-2xl font-bold text-foreground">
                {stats.customersWithPhone}
              </div>
              <p className="text-xs text-muted-foreground">
                {stats.totalCustomers > 0 ? Math.round((stats.customersWithPhone / stats.totalCustomers) * 100) : 0}% do total
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card border-chart-4/20 glow-effect">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-chart-4">
                Estados Únicos
              </CardTitle>
              <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-chart-4" />
            </CardHeader>
            <CardContent>
              <div className="text-lg sm:text-2xl font-bold text-foreground">
                {Object.keys(stats.customersByState).length}
              </div>
              <p className="text-xs text-muted-foreground">
                Cobertura geográfica
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-4 sm:space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto glass-card">
            <TabsTrigger value="overview" className="text-xs sm:text-sm py-2 px-3">
              <span className="hidden sm:inline">Visão Geral</span>
              <span className="sm:hidden">Geral</span>
            </TabsTrigger>
            <TabsTrigger value="geography" className="text-xs sm:text-sm py-2 px-3">
              <span className="hidden sm:inline">Geografia</span>
              <span className="sm:hidden">Mapa</span>
            </TabsTrigger>
            <TabsTrigger value="recent" className="text-xs sm:text-sm py-2 px-3">
              <span className="hidden sm:inline">Recentes</span>
              <span className="sm:hidden">Novos</span>
            </TabsTrigger>
            <TabsTrigger value="search" className="text-xs sm:text-sm py-2 px-3">
              <span className="hidden sm:inline">Busca Avançada</span>
              <span className="sm:hidden">Busca</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Top Estados */}
              <Card className="glass-card border-primary/20 glow-effect">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <MapPin className="w-5 h-5 text-primary" />
                    Top Estados
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {topStates.map(([state, count]) => (
                      <div key={state} className="flex items-center justify-between">
                        <span className="font-medium">{state}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-primary h-2 rounded-full" 
                              style={{ width: `${(count / Math.max(...topStates.map(([,c]) => c))) * 100}%` }}
                            ></div>
                          </div>
                          <Badge variant="secondary">{count}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Top Cidades */}
              <Card className="glass-card border-chart-3/20 glow-effect">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <MapPin className="w-5 h-5 text-chart-3" />
                    Top Cidades
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {topCities.map(([city, count]) => (
                      <div key={city} className="flex items-center justify-between">
                        <span className="font-medium">{city}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-chart-2 h-2 rounded-full" 
                              style={{ width: `${(count / Math.max(...topCities.map(([,c]) => c))) * 100}%` }}
                            ></div>
                          </div>
                          <Badge variant="outline">{count}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="geography" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Estados Detalhados */}
              <Card className="glass-card border-primary/20 glow-effect">
                <CardHeader>
                  <CardTitle className="text-foreground">Distribuição por Estado</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {Object.entries(stats.customersByState)
                      .sort(([,a], [,b]) => b - a)
                      .map(([state, count]) => (
                         <div key={state} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 hover-dark-text">
                           <span className="font-medium">{state}</span>
                           <Badge variant="secondary">{count} clientes</Badge>
                         </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              {/* Cidades Detalhadas */}
              <Card className="glass-card border-chart-3/20 glow-effect">
                <CardHeader>
                  <CardTitle className="text-foreground">Distribuição por Cidade</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {Object.entries(stats.customersByCity)
                      .sort(([,a], [,b]) => b - a)
                      .map(([city, count]) => (
                         <div key={city} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 hover-dark-text">
                           <span className="font-medium">{city}</span>
                           <Badge variant="secondary">{count} clientes</Badge>
                         </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="recent" className="space-y-4 sm:space-y-6">
            <Card className="glass-card border-chart-2/20 glow-effect">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Calendar className="w-5 h-5 text-chart-2" />
                  Clientes Recentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 sm:space-y-4">
                  {stats.recentCustomers.map((customer) => (
                     <div key={customer._id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 hover-dark-text gap-3 sm:gap-0">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Users className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-sm sm:text-base truncate">{customer.name}</p>
                          <p className="text-xs sm:text-sm text-muted-foreground truncate">
                            {customer.email || customer.phone || 'Sem contato'}
                          </p>
                        </div>
                      </div>
                      <div className="text-left sm:text-right pl-11 sm:pl-0">
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          {new Date(customer.createdAt).toLocaleDateString('pt-BR')}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {customer.city && customer.state ? `${customer.city}, ${customer.state}` : 'Localização não informada'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="search" className="space-y-4 sm:space-y-6">
            <Card className="glass-card border-chart-4/20 glow-effect">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Search className="w-5 h-5 text-chart-4" />
                  Busca Avançada
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Buscar por nome, email, cidade, estado..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 sm:py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm sm:text-base"
                    />
                  </div>
                  
                  <div className="text-sm text-muted-foreground">
                    {filteredCustomers.length} cliente(s) encontrado(s)
                  </div>

                  <div className="space-y-2 max-h-80 sm:max-h-96 overflow-y-auto">
                    {filteredCustomers.map((customer) => (
                       <div key={customer._id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 hover-dark-text gap-3 sm:gap-0">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Users className="w-4 h-4 text-primary" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-medium text-sm sm:text-base truncate">{customer.name}</p>
                            <p className="text-xs sm:text-sm text-muted-foreground truncate">
                              {customer.email && customer.phone 
                                ? `${customer.email} • ${customer.phone}`
                                : customer.email || customer.phone || 'Sem contato'
                              }
                            </p>
                          </div>
                        </div>
                        <div className="text-left sm:text-right pl-11 sm:pl-0">
                          <p className="text-xs sm:text-sm text-muted-foreground truncate">
                            {customer.city && customer.state ? `${customer.city}, ${customer.state}` : 'Localização não informada'}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Cadastrado em {new Date(customer.createdAt).toLocaleDateString('pt-BR')}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
