import Link from "next/link"
import Image from "next/image"
import { Bike, Wrench, Package, MapPin, MessageCircle, ExternalLink, ArrowRight, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Bike className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">Bicicleteria Balsamo</span>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="#servicios" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              Servicios
            </Link>
            <Link href="#sistemas" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              Sistemas
            </Link>
            <Link href="#nosotros" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              Nosotros
            </Link>
            <Link href="#contacto" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              Contacto
            </Link>
          </nav>
          <Button asChild size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="#contacto">
              <Phone className="mr-2 h-4 w-4" />
              Contactar
            </Link>
          </Button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/hero-bike.jpg"
              alt="Bicicleteria Balsamo"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
          </div>
          <div className="relative mx-auto max-w-6xl px-4 py-28 md:py-36">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary-foreground backdrop-blur-sm">
                <MapPin className="h-4 w-4" />
                Chamical, La Rioja
              </div>
              <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
                Bicicleteria Balsamo
              </h1>
              <p className="mb-8 text-pretty text-lg text-white/80 md:text-xl">
                Venta de bicicletas, repuestos y servicio tecnico en Chamical. Tu confianza sobre ruedas desde hace anos.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href="https://bicicleteriabalsamo.xyz" target="_blank" rel="noopener noreferrer">
                    Sistema Principal
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white">
                  <Link href="https://forrajeria.bicicleteriabalsamo.xyz" target="_blank" rel="noopener noreferrer">
                    Forrajeria
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" className="bg-white text-foreground hover:bg-white/90">
                  <Link href="#contacto">
                    Contactar
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Systems Section */}
        <section id="sistemas" className="border-b border-border bg-muted/50 py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-12 text-center">
              <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
                Plataformas
              </span>
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">Acceso a Sistemas</h2>
              <p className="text-muted-foreground">Ingresa a nuestras plataformas de gestion</p>
            </div>
            <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
              <Link href="https://bicicleteriabalsamo.xyz" target="_blank" rel="noopener noreferrer" className="group">
                <Card className="h-full overflow-hidden border-border bg-card transition-all duration-300 hover:border-primary hover:shadow-xl hover:shadow-primary/10">
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src="/images/bike-shop.jpg"
                      alt="Sistema Principal"
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                  </div>
                  <CardHeader className="relative -mt-8">
                    <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-xl border-4 border-card bg-primary text-primary-foreground shadow-lg">
                      <Bike className="h-7 w-7" />
                    </div>
                    <CardTitle className="flex items-center gap-2 text-xl text-card-foreground">
                      Sistema Principal
                      <ExternalLink className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                    </CardTitle>
                    <CardDescription className="text-base">
                      Gestion completa de la bicicleteria. Inventario, ventas y mas.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="text-sm font-medium text-primary">bicicleteriabalsamo.xyz</span>
                  </CardContent>
                </Card>
              </Link>
              <Link href="https://forrajeria.bicicleteriabalsamo.xyz" target="_blank" rel="noopener noreferrer" className="group">
                <Card className="h-full overflow-hidden border-border bg-card transition-all duration-300 hover:border-primary hover:shadow-xl hover:shadow-primary/10">
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src="/images/accessories.jpg"
                      alt="Forrajeria"
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                  </div>
                  <CardHeader className="relative -mt-8">
                    <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-xl border-4 border-card bg-accent text-accent-foreground shadow-lg">
                      <Package className="h-7 w-7" />
                    </div>
                    <CardTitle className="flex items-center gap-2 text-xl text-card-foreground">
                      Forrajeria
                      <ExternalLink className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                    </CardTitle>
                    <CardDescription className="text-base">
                      Sistema de gestion para la forrajeria. Productos y stock.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="text-sm font-medium text-primary">forrajeria.bicicleteriabalsamo.xyz</span>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="servicios" className="border-b border-border py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-12 text-center">
              <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
                Servicios
              </span>
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">Nuestros Servicios</h2>
              <p className="text-muted-foreground">Todo lo que necesitas para tu bicicleta</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <Card className="group border-border bg-card text-center transition-all duration-300 hover:border-primary hover:shadow-lg">
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary">
                    <Bike className="h-8 w-8 text-primary transition-colors group-hover:text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl text-card-foreground">Venta de Bicicletas</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Amplia variedad de bicicletas para todas las edades y necesidades. Mountain bike, urbanas, infantiles y mas.
                  </p>
                </CardContent>
              </Card>
              <Card className="group border-border bg-card text-center transition-all duration-300 hover:border-primary hover:shadow-lg">
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary">
                    <Package className="h-8 w-8 text-primary transition-colors group-hover:text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl text-card-foreground">Repuestos y Accesorios</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Todo tipo de repuestos y accesorios. Cubiertas, camaras, frenos, cadenas, cascos y mucho mas.
                  </p>
                </CardContent>
              </Card>
              <Card className="group border-border bg-card text-center transition-all duration-300 hover:border-primary hover:shadow-lg">
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary">
                    <Wrench className="h-8 w-8 text-primary transition-colors group-hover:text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl text-card-foreground">Mantenimiento y Reparacion</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Servicio tecnico profesional. Reparaciones, ajustes, cambio de piezas y mantenimiento preventivo.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="nosotros" className="relative overflow-hidden border-b border-border py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid items-center gap-12 md:grid-cols-2">
              <div className="relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src="/images/service-repair.jpg"
                    alt="Servicio tecnico"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 hidden rounded-xl border-4 border-background bg-primary p-6 shadow-xl md:block">
                  <p className="text-3xl font-bold text-primary-foreground">+10</p>
                  <p className="text-sm text-primary-foreground/80">Anos de experiencia</p>
                </div>
              </div>
              <div>
                <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
                  Sobre Nosotros
                </span>
                <h2 className="mb-6 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                  Tu bicicleteria de confianza en Chamical
                </h2>
                <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
                  Somos una bicicleteria de confianza en Chamical, La Rioja. Con anos de experiencia en el rubro, 
                  nos dedicamos a ofrecer productos de calidad y un servicio tecnico profesional a toda la comunidad.
                </p>
                <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
                  Nuestro compromiso es brindar la mejor atencion y asesoramiento para que encuentres 
                  exactamente lo que necesitas, ya sea una bicicleta nueva, repuestos o reparaciones.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 rounded-lg bg-muted px-4 py-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-sm font-medium text-foreground">Calidad garantizada</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-muted px-4 py-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-sm font-medium text-foreground">Precios justos</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-muted px-4 py-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-sm font-medium text-foreground">Atencion personalizada</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contacto" className="bg-muted/50 py-20">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-2xl text-center">
              <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
                Contacto
              </span>
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">Contactanos</h2>
              <p className="mb-8 text-lg text-muted-foreground">
                Estamos para ayudarte. Escribinos por WhatsApp o visitanos en nuestro local.
              </p>
              <div className="flex flex-col items-center gap-6">
                <Button asChild size="lg" className="bg-[#25D366] px-8 text-white shadow-lg shadow-[#25D366]/30 hover:bg-[#22c55e]">
                  <Link href="https://wa.me/549" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Escribinos por WhatsApp
                  </Link>
                </Button>
                <div className="flex items-center gap-2 rounded-full bg-background px-6 py-3 text-muted-foreground shadow-sm">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span className="font-medium">Chamical, La Rioja, Argentina</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-foreground py-12 text-background">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Bike className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">Bicicleteria Balsamo</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-background/70">
              <Link href="https://bicicleteriabalsamo.xyz" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-background">
                Sistema Principal
              </Link>
              <Link href="https://forrajeria.bicicleteriabalsamo.xyz" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-background">
                Forrajeria
              </Link>
              <Link href="#contacto" className="transition-colors hover:text-background">
                Contacto
              </Link>
            </div>
          </div>
          <div className="mt-8 border-t border-background/20 pt-8 text-center text-sm text-background/60">
            <p>web.bicicleteriabalsamo.xyz</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
