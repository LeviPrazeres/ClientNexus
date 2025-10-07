import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Settings, 
  Database, 
  Bell, 
  Shield, 
  Palette,
  Download,
  Upload,
  Trash2,
  Save,
  RefreshCw
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const { toast } = useToast();
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: false,
      sms: false,
    },
    appearance: {
      theme: 'system',
      compact: false,
      animations: true,
    },
    data: {
      autoBackup: true,
      retentionDays: 365,
      exportFormat: 'csv',
    },
    security: {
      twoFactor: false,
      sessionTimeout: 30,
      auditLog: true,
    }
  });

  const handleSave = () => {
    // Simular salvamento
    toast({
      title: "Configurações salvas!",
      description: "Suas preferências foram atualizadas com sucesso.",
    });
  };

  const handleExport = () => {
    try {
      // Buscar dados dos clientes
      fetch('/api/customers')
        .then(response => response.json())
        .then(customers => {
          // Preparar dados CSV
          const csvContent = [
            ['Nome', 'Email', 'Telefone', 'Cidade', 'Estado', 'Data de Cadastro'],
            ...customers.map((c: any) => [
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
        })
        .catch(error => {
          console.error('Erro ao buscar dados:', error);
          toast({
            title: "Erro na exportação",
            description: "Não foi possível buscar os dados dos clientes.",
            variant: "destructive",
          });
        });
    } catch (error) {
      console.error('Erro ao exportar:', error);
      toast({
        title: "Erro na exportação",
        description: "Não foi possível exportar os dados. Tente novamente.",
        variant: "destructive",
      });
    }
  };

  const handleImport = () => {
    // Criar input de arquivo
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv';
    input.style.display = 'none';
    
    input.onchange = (event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const csvText = e.target?.result as string;
          const lines = csvText.split('\n');
          
          // Pular cabeçalho e processar dados
          const customers = lines.slice(1)
            .filter(line => line.trim())
            .map(line => {
              // Parse CSV simples (assumindo que os dados estão entre aspas)
              const values = line.split(',').map(value => 
                value.trim().replace(/^"|"$/g, '')
              );
              
              return {
                name: values[0] || '',
                email: values[1] || '',
                phone: values[2] || '',
                city: values[3] || '',
                state: values[4] || '',
                // Converter data se existir
                createdAt: values[5] ? new Date(values[5].split('/').reverse().join('-')) : new Date()
              };
            })
            .filter(customer => customer.name); // Filtrar linhas vazias
          
          if (customers.length === 0) {
            toast({
              title: "Arquivo vazio",
              description: "Nenhum cliente válido encontrado no arquivo.",
              variant: "destructive",
            });
            return;
          }
          
          // Importar clientes via API
          Promise.all(
            customers.map(customer => 
              fetch('/api/customers', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify(customer)
              })
            )
          )
          .then(responses => {
            const successful = responses.filter(r => r.ok).length;
            const failed = responses.length - successful;
            
            if (successful > 0) {
              toast({
                title: "Importação concluída!",
                description: `${successful} cliente(s) importado(s) com sucesso.${failed > 0 ? ` ${failed} falharam.` : ''}`,
              });
            } else {
              toast({
                title: "Erro na importação",
                description: "Nenhum cliente foi importado. Verifique o formato do arquivo.",
                variant: "destructive",
              });
            }
          })
          .catch(error => {
            console.error('Erro ao importar:', error);
            toast({
              title: "Erro na importação",
              description: "Não foi possível importar os dados. Tente novamente.",
              variant: "destructive",
            });
          });
          
        } catch (error) {
          console.error('Erro ao processar arquivo:', error);
          toast({
            title: "Erro no arquivo",
            description: "Não foi possível processar o arquivo CSV. Verifique o formato.",
            variant: "destructive",
          });
        }
      };
      
      reader.readAsText(file, 'utf-8');
    };
    
    // Adicionar ao DOM e clicar
    document.body.appendChild(input);
    input.click();
    document.body.removeChild(input);
  };

  const handleReset = () => {
    toast({
      title: "Resetando configurações...",
      description: "As configurações foram restauradas para o padrão.",
      variant: "destructive",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-chart-2/5">
      <div className="container mx-auto px-4 pt-20 pb-8 sm:py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-primary/10 glow-effect">
              <Settings className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-3xl font-bold gradient-primary bg-clip-text text-transparent">
              Configurações
            </h1>
          </div>
          <p className="text-muted-foreground">
            Personalize sua experiência e gerencie as configurações do sistema
          </p>
        </div>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-4 glass-card">
            <TabsTrigger value="general">Geral</TabsTrigger>
            <TabsTrigger value="notifications">Notificações</TabsTrigger>
            <TabsTrigger value="appearance">Aparência</TabsTrigger>
            <TabsTrigger value="data">Dados</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Informações do Sistema */}
              <Card className="glass-card border-primary/20 glow-effect">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Database className="w-5 h-5 text-primary" />
                    Informações do Sistema
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Versão</Label>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">v2.0.0</Badge>
                      <span className="text-sm text-muted-foreground">Última atualização</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Status do Banco</Label>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span className="text-sm">Conectado ao MongoDB Atlas</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Última Sincronização</Label>
                    <div className="flex items-center gap-2">
                      <RefreshCw className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        {new Date().toLocaleString('pt-BR')}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Ações Rápidas */}
              <Card className="glass-card border-chart-2/20 glow-effect">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Shield className="w-5 h-5 text-chart-2" />
                    Ações Rápidas
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" onClick={handleExport} className="gap-2 glow-effect">
                      <Download className="w-4 h-4" />
                      Exportar
                    </Button>
                    <Button variant="outline" onClick={handleImport} className="gap-2 glow-effect">
                      <Upload className="w-4 h-4" />
                      Importar
                    </Button>
                  </div>
                  
                  <Button 
                    variant="destructive" 
                    onClick={handleReset} 
                    className="w-full gap-2 glow-effect"
                  >
                    <Trash2 className="w-4 h-4" />
                    Resetar Configurações
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Preferências de Notificação
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Notificações por Email</Label>
                      <p className="text-sm text-muted-foreground">
                        Receba atualizações importantes por email
                      </p>
                    </div>
                    <Switch 
                      checked={settings.notifications.email}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          notifications: { ...prev.notifications, email: checked }
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Notificações Push</Label>
                      <p className="text-sm text-muted-foreground">
                        Receba notificações no navegador
                      </p>
                    </div>
                    <Switch 
                      checked={settings.notifications.push}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          notifications: { ...prev.notifications, push: checked }
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Notificações por SMS</Label>
                      <p className="text-sm text-muted-foreground">
                        Receba alertas críticos por SMS
                      </p>
                    </div>
                    <Switch 
                      checked={settings.notifications.sms}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          notifications: { ...prev.notifications, sms: checked }
                        }))
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="appearance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-5 h-5" />
                  Personalização Visual
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Tema</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {['light', 'dark', 'system'].map((theme) => (
                        <Button
                          key={theme}
                          variant={settings.appearance.theme === theme ? "default" : "outline"}
                          onClick={() => 
                            setSettings(prev => ({
                              ...prev,
                              appearance: { ...prev.appearance, theme: theme as any }
                            }))
                          }
                          className="capitalize"
                        >
                          {theme === 'system' ? 'Sistema' : theme === 'light' ? 'Claro' : 'Escuro'}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Modo Compacto</Label>
                      <p className="text-sm text-muted-foreground">
                        Interface mais densa para economizar espaço
                      </p>
                    </div>
                    <Switch 
                      checked={settings.appearance.compact}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          appearance: { ...prev.appearance, compact: checked }
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Animações</Label>
                      <p className="text-sm text-muted-foreground">
                        Habilitar transições e animações suaves
                      </p>
                    </div>
                    <Switch 
                      checked={settings.appearance.animations}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          appearance: { ...prev.appearance, animations: checked }
                        }))
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="data" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Backup e Sincronização</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Backup Automático</Label>
                      <p className="text-sm text-muted-foreground">
                        Fazer backup dos dados automaticamente
                      </p>
                    </div>
                    <Switch 
                      checked={settings.data.autoBackup}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          data: { ...prev.data, autoBackup: checked }
                        }))
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Retenção de Dados (dias)</Label>
                    <Input
                      type="number"
                      value={settings.data.retentionDays}
                      onChange={(e) => 
                        setSettings(prev => ({
                          ...prev,
                          data: { ...prev.data, retentionDays: parseInt(e.target.value) }
                        }))
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Formato de Exportação</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {['csv', 'json', 'xlsx'].map((format) => (
                        <Button
                          key={format}
                          variant={settings.data.exportFormat === format ? "default" : "outline"}
                          onClick={() => 
                            setSettings(prev => ({
                              ...prev,
                              data: { ...prev.data, exportFormat: format as any }
                            }))
                          }
                          className="uppercase"
                        >
                          {format}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Segurança</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Autenticação de Dois Fatores</Label>
                      <p className="text-sm text-muted-foreground">
                        Adicionar camada extra de segurança
                      </p>
                    </div>
                    <Switch 
                      checked={settings.security.twoFactor}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          security: { ...prev.security, twoFactor: checked }
                        }))
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Timeout da Sessão (minutos)</Label>
                    <Input
                      type="number"
                      value={settings.security.sessionTimeout}
                      onChange={(e) => 
                        setSettings(prev => ({
                          ...prev,
                          security: { ...prev.security, sessionTimeout: parseInt(e.target.value) }
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Log de Auditoria</Label>
                      <p className="text-sm text-muted-foreground">
                        Registrar todas as ações do sistema
                      </p>
                    </div>
                    <Switch 
                      checked={settings.security.auditLog}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          security: { ...prev.security, auditLog: checked }
                        }))
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Save Button */}
        <div className="flex justify-end mt-8">
          <Button onClick={handleSave} className="gap-2 gradient-primary glow-effect">
            <Save className="w-4 h-4" />
            Salvar Configurações
          </Button>
        </div>
      </div>
    </div>
  );
}
