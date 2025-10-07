import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Users, 
  BarChart3, 
  Settings, 
  Menu, 
  X,
  Home,
  Database,
  Download,
  Bell
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const navigation = [
  { name: "Dashboard", href: "/", icon: BarChart3, description: "Visão geral e relatórios" },
  { name: "Clientes", href: "/customers", icon: Users, description: "Gerenciar clientes" },
  { name: "Configurações", href: "/settings", icon: Settings, description: "Configurações do sistema" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-20 glass-card border-b border-border/50">
        <div className="flex items-center justify-between p-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setIsOpen(!isOpen)}
            className="glass-card shadow-lg border-2 border-primary/20 hover:border-primary/40 w-10 h-10 glow-effect"
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg gradient-primary glow-effect">
              <Database className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold gradient-primary bg-clip-text text-transparent">
              ClientNexus
            </span>
          </div>
          <div className="w-10"></div>
        </div>
      </div>

      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-30"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full w-72 sm:w-80 glass-card
        border-r border-border/50 z-40 transform transition-transform duration-300 smooth-transition
        lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-border/50">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl gradient-primary glow-effect">
                <Database className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold gradient-primary bg-clip-text text-transparent">
                  ClientNexus
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Sistema de Gestão
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 sm:p-6 space-y-2">
            {navigation.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <div
                    className={`
                      flex items-center gap-3 p-3 rounded-xl smooth-transition cursor-pointer group
                      ${isActive 
                        ? 'bg-gradient-to-r from-primary/10 to-chart-2/10 border border-primary/20 shadow-sm glow-effect' 
                        : 'hover:bg-accent/50 hover:glow-effect hover-dark-text'
                      }
                    `}
                    onClick={() => setIsOpen(false)}
                  >
                    <div className={`
                      p-2 rounded-lg smooth-transition
                      ${isActive 
                        ? 'gradient-primary text-white glow-effect' 
                        : 'bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary group-hover:glow-effect group-hover:hover-dark-text'
                      }
                    `}>
                      <item.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`
                        text-sm sm:text-base font-medium smooth-transition
                        ${isActive ? 'text-primary' : 'text-foreground'}
                      `}>
                        {item.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate hidden sm:block">
                        {item.description}
                      </p>
                    </div>
                    {isActive && (
                      <div className="w-2 h-2 rounded-full bg-primary glow-effect" />
                    )}
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 sm:p-6 border-t border-border/50">
            <Card className="p-4 glass-card border-primary/20 glow-effect">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 glow-effect">
                  <Bell className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    Sistema Atualizado
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Versão 2.0 com relatórios
                  </p>
                </div>
                <Badge variant="secondary" className="text-xs glow-effect">
                  Novo
                </Badge>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Main content offset */}
      <div className="lg:ml-80" />
    </>
  );
}
