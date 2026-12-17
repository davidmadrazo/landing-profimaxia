import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Condiciones del servicio | ProfimaxIA',
  description: 'Condiciones de uso de la Fábrica de ProfimaxIA, la herramienta con la que publicamos en YouTube y TikTok.',
}

const ACTUALIZADA = '17 de diciembre de 2026'

export default function CondicionesPage() {
  return (
    <main className="min-h-[100dvh] px-6 lg:px-12 py-10 sm:py-16">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs text-white/40 hover:text-white transition-colors duration-300 mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Volver a ProfimaxIA
        </Link>

        <h1
          className="text-3xl sm:text-4xl font-bold text-white mb-3"
          style={{ fontFamily: 'var(--font-clash), system-ui' }}
        >
          Condiciones del servicio
        </h1>
        <p className="text-xs text-white/40 mb-10">Última actualización: {ACTUALIZADA}</p>

        <section className="space-y-8 text-sm text-white/60 leading-relaxed">
          <div>
            <h2 className="text-white font-semibold mb-1.5">El servicio</h2>
            <p>
              La Fábrica de ProfimaxIA es una herramienta interna de David Madrazo Martínez (ProfimaxIA), NIF
              72353794A, para publicar los vídeos de sus propias cuentas en Instagram, YouTube y TikTok y medir sus
              resultados. Solo la usan los responsables de ProfimaxIA.
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-1.5">YouTube y TikTok</h2>
            <p>
              La Fábrica usa los servicios de la API de YouTube. Quien conecta un canal acepta los{' '}
              <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                Términos del Servicio de YouTube
              </a>{' '}
              y la{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                Política de Privacidad de Google
              </a>
              . Al conectar una cuenta de TikTok se aplican también sus condiciones y sus normas de la comunidad.
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-1.5">Uso correcto</h2>
            <p>
              Solo se publican contenidos propios o con derechos, que cumplan las normas de cada plataforma. La
              herramienta no publica nada sin que lo haya decidido su responsable.
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-1.5">Datos personales</h2>
            <p>
              Cómo tratamos los datos se explica en la{' '}
              <Link href="/privacidad" className="underline hover:text-white">
                política de privacidad
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-1.5">Contacto</h2>
            <p>
              <a href="mailto:davidmadrazo@profimaxia.com" className="underline hover:text-white">
                davidmadrazo@profimaxia.com
              </a>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
