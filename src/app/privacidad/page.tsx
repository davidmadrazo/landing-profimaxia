import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Política de privacidad | ProfimaxIA',
  description:
    'Qué datos trata ProfimaxIA y su Fábrica de vídeos al conectar canales de YouTube y cuentas de TikTok, para qué, dónde se guardan y cómo retirar el permiso.',
}

const ACTUALIZADA = '17 de diciembre de 2026'

export default function PrivacidadPage() {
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
          Política de privacidad
        </h1>
        <p className="text-xs text-white/40 mb-10">Última actualización: {ACTUALIZADA}</p>

        <section className="space-y-8 text-sm text-white/60 leading-relaxed">
          <div>
            <h2 className="text-white font-semibold mb-1.5">Quién es el responsable</h2>
            <p>
              David Madrazo Martínez (ProfimaxIA), NIF 72353794A, España. Contacto:{' '}
              <a href="mailto:davidmadrazo@profimaxia.com" className="underline hover:text-white">
                davidmadrazo@profimaxia.com
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-1.5">A qué se aplica</h2>
            <p>
              A la Fábrica de ProfimaxIA, la herramienta interna con la que publicamos los vídeos de nuestras propias
              cuentas en Instagram, YouTube y TikTok. Solo conectan cuentas los responsables de ProfimaxIA: no es un
              servicio abierto al público.
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-1.5">Uso de los servicios de la API de YouTube</h2>
            <p>
              La Fábrica usa los servicios de la API de YouTube. Al conectar un canal aceptas los{' '}
              <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                Términos del Servicio de YouTube
              </a>
              , y los datos que recibimos de Google se tratan también según la{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                Política de Privacidad de Google
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-1.5">Qué datos tratamos</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>De YouTube: el identificador y el nombre del canal conectado, y los permisos concedidos.</li>
              <li>
                Los vídeos que subimos y lo que YouTube devuelve de ellos: su identificador, su enlace, su estado y sus
                estadísticas (visualizaciones, me gusta, comentarios y tiempo de visionado).
              </li>
              <li>De TikTok: el identificador y el nombre de la cuenta, y el estado y las estadísticas de los vídeos que enviamos.</li>
              <li>Los tokens de acceso que dan Google y TikTok al conectar, guardados cifrados.</li>
            </ul>
            <p className="mt-2">No pedimos ni guardamos datos de las personas que ven los vídeos.</p>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-1.5">Para qué los usamos</h2>
            <p>
              Solo para subir y publicar en esas cuentas los vídeos que decidimos nosotros, comprobar que se han
              publicado y medir cómo funcionan. No los vendemos, no los usamos para publicidad y no los cedemos a
              terceros, salvo a los proveedores que alojan la herramienta y por obligación legal.
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-1.5">Dónde se guardan</h2>
            <p>
              En la base de datos de ProfimaxIA, en servidores de la Unión Europea, y en la plataforma de alojamiento de
              la aplicación (Vercel). Los tokens se cifran antes de guardarlos y solo los usa el servidor.
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-1.5">Cuánto tiempo</h2>
            <p>
              Mientras la cuenta siga conectada. Al desconectarla se borran sus tokens, y las estadísticas guardadas se
              borran a petición o cuando dejan de hacer falta.
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-1.5">Cómo retirar el permiso</h2>
            <p>
              Desconectando la cuenta en la Fábrica o desde la{' '}
              <a
                href="https://myaccount.google.com/connections"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white"
              >
                página de conexiones de tu cuenta de Google
              </a>
              . En TikTok, desde Ajustes, Seguridad, Gestionar permisos de apps.
            </p>
          </div>

          <div>
            <h2 className="text-white font-semibold mb-1.5">Tus derechos</h2>
            <p>
              Puedes pedir el acceso, la rectificación, la supresión, la limitación, la portabilidad o la oposición
              escribiendo a davidmadrazo@profimaxia.com. Si crees que no se respetan, puedes reclamar ante la Agencia
              Española de Protección de Datos (aepd.es).
            </p>
          </div>
        </section>

        <p className="text-xs text-white/30 mt-12 pt-6 border-t border-white/[0.06]">
          Consulta también las{' '}
          <Link href="/condiciones" className="underline hover:text-white transition-colors duration-300">
            condiciones del servicio
          </Link>
          .
        </p>
      </div>
    </main>
  )
}
