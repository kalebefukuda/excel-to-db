import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Database, FileSpreadsheet, Zap, Shield, ArrowRight, CheckCircle } from "lucide-react"

export default function HomePage() {
  function ProvidersStrip() {
    const items = [
      "PostgreSQL", "MySQL/MariaDB", "SQL Server", "SQLite", "Oracle (roadmap)"
    ]
    return (
      <div className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground">
        {items.map((t) => (
          <Badge key={t} variant="outline" className="rounded-full">
            {t}
          </Badge>
        ))}
      </div>
    )
  }
  
  function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
    return (
      <Card className="h-full">
        <CardHeader className="flex flex-row items-center gap-3">
          <div className="rounded-lg border bg-muted p-2 text-primary">{icon}</div>
          <CardTitle className="text-base font-semibold">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>{desc}</CardDescription>
        </CardContent>
      </Card>
    )
  }
  
  function StepCard({ step, title, desc }: { step: string; title: string; desc: string }) {
    return (
      <Card className="h-full text-center">
        <CardHeader>
          <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
            {step}
          </div>
          <CardTitle className="text-base font-semibold">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="mx-auto max-w-[24ch]">{desc}</CardDescription>
        </CardContent>
      </Card>
    )
  }
  
  return (
    <main className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,hsl(var(--primary)/0.12),transparent_60%)]" />
      <div className="container mx-auto max-w-6xl px-4 py-16 md:py-24 space-y-16">
        {/* HERO */}
        <section className="text-center space-y-8">
          <div className="flex items-center justify-center gap-2">
            <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs">Multi-SGBD</Badge>
            <span className="text-xs text-muted-foreground">Dialetos SQL • Sem guardar credenciais</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Transforme Planilhas em{" "}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Tabelas SQL
            </span>
          </h1>

          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Upload de Excel/CSV, inferência de schema, edição de tipos e execução transacional.
            Suporte a PostgreSQL, MySQL/MariaDB, SQL Server e SQLite. Oracle no roadmap.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/import">
              <Button size="lg" className="h-12 px-7">Começar agora<ArrowRight className="ml-2 h-5 w-5" /></Button>
            </Link>
            <Link href="/import">
              <Button variant="outline" size="lg" className="h-12 px-7">Ver demonstração</Button>
            </Link>
          </div>

          <ProvidersStrip />
        </section>

        {/* RECURSOS */}
        <section className="space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-2xl font-semibold">Recursos essenciais</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">Fluxo claro, segurança e performance entre bancos.</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<FileSpreadsheet className="h-6 w-6" />}
              title="Upload simples"
              desc="Excel (.xlsx/.xls) e CSV com preview instantâneo e validação de formato."
            />
            <FeatureCard
              icon={<Database className="h-6 w-6" />}
              title="Inferência de schema"
              desc="Sugestão de tipos, PK, unique e índices. Edição antes de gerar o DDL."
            />
            <FeatureCard
              icon={<Zap className="h-6 w-6" />}
              title="Performance"
              desc="COPY/LOAD DATA/BULK INSERT por dialeto; fallback para INSERT batelado e chunks."
            />
            <FeatureCard
              icon={<Shield className="h-6 w-6" />}
              title="Segurança"
              desc="Credenciais não persistidas. Nomes sanitizados. SQL parametrizado."
            />
            <FeatureCard
              icon={<CheckCircle className="h-6 w-6" />}
              title="Validação em tempo real"
              desc="Teste de conexão, checagem de tipos e revisão do DDL por destino."
            />
            <FeatureCard
              icon={<Database className="h-6 w-6" />}
              title="Dialetos suportados"
              desc="PostgreSQL, MySQL/MariaDB, SQL Server e SQLite. Oracle em planejamento."
            />
          </div>
        </section>

        {/* ETAPAS */}
        <section className="space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-2xl font-semibold">Fluxo em 5 etapas</h2>
            <p className="text-muted-foreground">Controle total do início ao fim.</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            <StepCard step="1" title="Upload"  desc="Envie Excel/CSV e selecione a aba." />
            <StepCard step="2" title="Schema"  desc="Ajuste tipos, PK, unique e índices." />
            <StepCard step="3" title="Destino" desc="Escolha o SGBD (Postgres, MySQL, SQL Server, SQLite)." />
            <StepCard step="4" title="Conexão" desc="Informe sua connection string e teste." />
            <StepCard step="5" title="Execução" desc="Gere DDL por dialeto e rode a carga com progresso." />
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-2xl border bg-card p-10 text-center">
          <h3 className="text-2xl font-semibold">Pronto para múltiplos bancos</h3>
          <p className="mt-2 text-muted-foreground">Uma UI. Vários dialetos. Zero retrabalho.</p>
          <div className="mt-6">
            <Link href="/import">
              <Button size="lg" className="h-12 px-8">Iniciar importação<ArrowRight className="ml-2 h-5 w-5" /></Button>
            </Link>
          </div>
        </section>

        {/* RODAPÉ */}
        <footer className="border-t pt-8">
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center gap-2">
              <Database className="h-5 w-5 text-primary" />
              <span className="font-semibold">Excel to DB</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Open-source. Excel/CSV → SQL para diversos SGBDs, com segurança e velocidade.
            </p>
            <div className="flex justify-center gap-4 text-xs text-muted-foreground">
              <span>Seguro</span><span>•</span><span>Rápido</span><span>•</span><span>Confiável</span>
            </div>
          </div>
        </footer>
      </div>
    </main>
  )
}
