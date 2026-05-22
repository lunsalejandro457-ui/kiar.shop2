import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { LegalAccordion } from '@/components/LegalAccordion';
import type { ReactNode } from 'react';

interface LegalContent {
  title: string;
  updated: string;
  items: { title: string; content: ReactNode }[];
}

const legalPages: Record<string, LegalContent> = {
  privacidad: {
    title: 'Política de Privacidad',
    updated: 'Última actualización: mayo 2025',
    items: [
      {
        title: '¿Qué información recopilamos?',
        content: (
          <>
            <p className="mb-3">
              Recopilamos información de dos fuentes principales:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Datos de navegación:</strong> Información técnica como tu
                dirección IP, tipo de navegador, páginas visitadas y tiempo de
                permanencia. Esto nos ayuda a mejorar la experiencia del sitio.
              </li>
              <li>
                <strong>Información proporcionada voluntariamente:</strong>
                Cuando nos contactas por WhatsApp o correo electrónico, recibimos
                los datos que decides compartir con nosotros (nombre, número de
                teléfono, mensaje).
              </li>
            </ul>
          </>
        ),
      },
      {
        title: 'Uso de cookies',
        content: (
          <>
            <p className="mb-3">
              Utilizamos cookies para mejorar tu experiencia de navegación:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Cookies esenciales:</strong> Necesarias para el
                funcionamiento básico del sitio.
              </li>
              <li>
                <strong>Cookies de rendimiento:</strong> Nos ayudan a entender
                cómo interactúas con el sitio para mejorarlo continuamente.
              </li>
            </ul>
            <p className="mt-3">
              Puedes desactivar las cookies en la configuración de tu navegador
              en cualquier momento.
            </p>
          </>
        ),
      },
      {
        title: 'Comunicación por WhatsApp',
        content: (
          <p>
            Al contactarnos por WhatsApp al número 301 568 8987, aceptas que
            tratemos tu número de teléfono conforme a esta política de
            privacidad. Tu número de contacto no será compartido con terceros
            ni utilizado para fines de marketing sin tu consentimiento explícito.
          </p>
        ),
      },
      {
        title: 'Tus derechos',
        content: (
          <>
            <p className="mb-3">
              Como usuario, tienes los siguientes derechos sobre tus datos
              personales (derechos ARCO):
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Acceso:</strong> Conocer qué datos personales tenemos de
                ti.
              </li>
              <li>
                <strong>Rectificación:</strong> Corregir datos inexactos o
                incompletos.
              </li>
              <li>
                <strong>Cancelación:</strong> Solicitar la eliminación de tus
                datos de nuestros registros.
              </li>
              <li>
                <strong>Oposición:</strong> Oponerte al tratamiento de tus datos
                para fines específicos.
              </li>
            </ul>
            <p className="mt-3">
              Para ejercer estos derechos, contáctanos en{' '}
              <a
                href="mailto:hola@kiar.shop"
                className="text-kiar-cherry underline"
              >
                hola@kiar.shop
              </a>
              .
            </p>
          </>
        ),
      },
      {
        title: 'Cambios en esta política',
        content: (
          <p>
            Nos reservamos el derecho de actualizar esta política de privacidad
            en cualquier momento. Cualquier cambio será publicado en esta página
            con la fecha de actualización correspondiente. Te recomendamos
            revisar esta sección periódicamente.
          </p>
        ),
      },
    ],
  },
  'datos-personales': {
    title: 'Tratamiento de Datos Personales',
    updated: 'Última actualización: mayo 2025',
    items: [
      {
        title: 'Marco legal',
        content: (
          <p>
            El tratamiento de datos personales de KIAR&trade; se rige por la{' '}
            <strong>Ley 1581 de 2012</strong> (Régimen General de Protección de
            Datos Personales o Habeas Data) y el{' '}
            <strong>Decreto 1377 de 2013</strong> de la República de Colombia.
            Cumplimos con todos los requisitos establecidos en la normativa
            colombiana para la protección de datos personales.
          </p>
        ),
      },
      {
        title: 'Responsable del tratamiento',
        content: (
          <>
            <p className="mb-2">
              <strong>Razón social:</strong> KIAR&trade; Beauty &amp; Lifestyle
            </p>
            <p className="mb-2">
              <strong>País:</strong> Colombia
            </p>
            <p>
              <strong>Contacto:</strong>{' '}
              <a
                href="mailto:hola@kiar.shop"
                className="text-kiar-cherry underline"
              >
                hola@kiar.shop
              </a>
            </p>
          </>
        ),
      },
      {
        title: 'Finalidad del tratamiento',
        content: (
          <>
            <p className="mb-3">
              Tus datos personales serán tratados para las siguientes
              finalidades:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Atención al cliente y respuesta a consultas.</li>
              <li>
                Envío de información sobre lanzamientos y novedades de
                productos.
              </li>
              <li>Mejora continua de nuestros productos y servicios.</li>
              <li>Cumplimiento de obligaciones legales.</li>
            </ul>
          </>
        ),
      },
      {
        title: 'Autorización',
        content: (
          <p>
            Al proporcionar tus datos personales a través de cualquier canal de
            comunicación (WhatsApp, correo electrónico, formularios),
            autorizas expresamente a KIAR&trade; para realizar el tratamiento de
            tus datos conforme a los términos descritos en esta política.
          </p>
        ),
      },
      {
        title: 'Canales de atención',
        content: (
          <>
            <p className="mb-3">
              Para cualquier consulta sobre el tratamiento de tus datos
              personales, puedes contactarnos a través de:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>WhatsApp:</strong>{' '}
                <a
                  href="https://wa.me/573015688987"
                  className="text-kiar-cherry underline"
                >
                  301 568 8987
                </a>
              </li>
              <li>
                <strong>Correo electrónico:</strong>{' '}
                <a
                  href="mailto:hola@kiar.shop"
                  className="text-kiar-cherry underline"
                >
                  hola@kiar.shop
                </a>
              </li>
            </ul>
            <p className="mt-3">
              <strong>Tiempo de respuesta:</strong> 5 días hábiles.
            </p>
          </>
        ),
      },
    ],
  },
  terminos: {
    title: 'Términos y Condiciones',
    updated: 'Última actualización: mayo 2025',
    items: [
      {
        title: 'Naturaleza del sitio',
        content: (
          <p>
            Este sitio web es de carácter informativo y promocional.
            Actualmente no procesamos ventas en línea — estamos en modo
            &quot;Próximamente&quot;. La información sobre productos, precios y
            disponibilidad está sujeta a cambios sin previo aviso. El lanzamiento
            oficial de la tienda será anunciado a través de nuestras redes
            sociales.
          </p>
        ),
      },
      {
        title: 'Propiedad intelectual',
        content: (
          <p>
            KIAR&trade;, su logotipo, diseños, imágenes, textos y todos los
            materiales presentes en este sitio son propiedad exclusiva de
            KIAR&trade; Beauty &amp; Lifestyle. Queda prohibido cualquier uso no
            autorizado, reproducción, distribución o modificación de estos
            materiales sin consentimiento previo por escrito.
          </p>
        ),
      },
      {
        title: 'Marca registrada',
        content: (
          <p>
            KIAR&trade; es una marca registrada ante la Superintendencia de
            Industria y Comercio (SIC) de Colombia. El uso no autorizado de la
            marca, el logotipo o cualquier elemento identificativo de KIAR&trade;
            constituye una infracción sancionada por la ley colombiana.
          </p>
        ),
      },
      {
        title: 'Limitación de responsabilidad',
        content: (
          <p>
            El sitio web se proporciona &quot;tal cual&quot;. KIAR&trade; no
            garantiza la disponibilidad ininterrumpida del sitio ni se hace
            responsable por daños directos o indirectos derivados del uso o
            imposibilidad de uso del sitio. Nos esforzamos por mantener la
            información actualizada y precisa, pero no garantizamos que el
            contenido esté libre de errores.
          </p>
        ),
      },
      {
        title: 'Modificaciones',
        content: (
          <p>
            Nos reservamos el derecho de modificar estos términos y condiciones
            en cualquier momento. Los cambios entrarán en vigor desde su
            publicación en esta página. El uso continuado del sitio después de
            cualquier modificación constituye tu aceptación de los nuevos
            términos.
          </p>
        ),
      },
    ],
  },
  envios: {
    title: 'Política de Envíos y Devoluciones',
    updated: 'Última actualización: mayo 2025',
    items: [
      {
        title: 'Próximamente',
        content: (
          <p>
            Nuestra tienda en línea está en preparación. Muy pronto podrás
            comprar productos KIAR&trade; desde cualquier parte de Colombia. Te
            invitamos a seguirnos en{' '}
            <a
              href="https://instagram.com/somoskiar"
              className="text-kiar-cherry underline"
            >
              @somoskiar
            </a>{' '}
            para ser el primero en conocer nuestro lanzamiento oficial.
          </p>
        ),
      },
      {
        title: 'Zonas de cobertura',
        content: (
          <>
            <p className="mb-3">
              Una vez activa la tienda, realizaremos envíos a todo el territorio
              colombiano:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Envío gratis</strong> en compras superiores a $150.000
                COP.
              </li>
              <li>
                <strong>Envío estándar:</strong> $12.000 COP para compras
                inferiores al monto mínimo.
              </li>
            </ul>
          </>
        ),
      },
      {
        title: 'Tiempos de entrega',
        content: (
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Bogotá:</strong> 1-2 días hábiles.
            </li>
            <li>
              <strong>Principales ciudades</strong> (Medellín, Cali, Barranquilla,
              Cartagena): 2-4 días hábiles.
            </li>
            <li>
              <strong>Resto del país:</strong> 3-6 días hábiles.
            </li>
          </ul>
        ),
      },
      {
        title: 'Devoluciones',
        content: (
          <>
            <p className="mb-3">
              Tu satisfacción es nuestra prioridad. Nuestra política de
              devoluciones será:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Tienes <strong>15 días calendario</strong> desde la recepción de
                tu pedido para solicitar una devolución.
              </li>
              <li>
                El producto debe estar <strong>sin usar</strong> y en su empaque
                original.
              </li>
              <li>
                Para iniciar una devolución, contáctanos por WhatsApp al 301 568
                8987.
              </li>
            </ul>
          </>
        ),
      },
      {
        title: 'Reembolsos',
        content: (
          <p>
            Los reembolsos serán procesados dentro de{' '}
            <strong>10 días hábiles</strong> después de recibir y verificar el
            producto devuelto. El reembolso se realizará mediante el mismo medio
            de pago utilizado en la compra original.
          </p>
        ),
      },
    ],
  },
  cookies: {
    title: 'Política de Cookies',
    updated: 'Última actualización: mayo 2025',
    items: [
      {
        title: '¿Qué son las cookies?',
        content: (
          <p>
            Las cookies son pequeños archivos de texto que se almacenan en tu
            dispositivo cuando visitas un sitio web. Sirven para recordar tus
            preferencias, mejorar la experiencia de navegación y proporcionar
            información a los propietarios del sitio. Las cookies no dañan tu
            dispositivo ni contienen virus.
          </p>
        ),
      },
      {
        title: 'Cookies que utilizamos',
        content: (
          <>
            <p className="mb-3">En KIAR&trade; utilizamos dos tipos de cookies:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Cookies esenciales:</strong> Son necesarias para el
                funcionamiento básico del sitio. Permiten la navegación por las
                páginas y el acceso a áreas seguras. Sin estas cookies, el sitio
                no puede funcionar correctamente.
              </li>
              <li>
                <strong>Cookies analíticas:</strong> Nos ayudan a entender cómo
                los visitantes interactúan con el sitio recopilando información
                de forma anónima. Esto nos permite mejorar continuamente la
                experiencia del usuario.
              </li>
            </ul>
            <p className="mt-3">
              <strong>No utilizamos cookies de publicidad</strong> ni compartimos
              datos con redes publicitarias de terceros.
            </p>
          </>
        ),
      },
      {
        title: 'Cómo gestionar las cookies',
        content: (
          <>
            <p className="mb-3">
              Puedes desactivar las cookies en cualquier momento a través de la
              configuración de tu navegador:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Chrome:</strong> Configuración {'>'} Privacidad y
                seguridad {'>'} Cookies.
              </li>
              <li>
                <strong>Safari:</strong> Preferencias {'>'} Privacidad {'>'}
                Cookies.
              </li>
              <li>
                <strong>Firefox:</strong> Opciones {'>'} Privacidad {'>'}
                Cookies.
              </li>
            </ul>
            <p className="mt-3">
              Desactivar las cookies no afecta el funcionamiento básico de este
              sitio.
            </p>
          </>
        ),
      },
      {
        title: 'Consentimiento',
        content: (
          <p>
            Al hacer clic en &quot;Aceptar&quot; en nuestro banner de cookies,
            autorizas el uso de cookies conforme a lo descrito en esta política.
            Puedes revocar tu consentimiento en cualquier momento desactivando
            las cookies en la configuración de tu navegador.
          </p>
        ),
      },
    ],
  },
};

export function LegalPage() {
  const { pageId } = useParams<{ pageId: string }>();
  const content = pageId ? legalPages[pageId] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pageId]);

  if (!content) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <main className="pt-32 pb-24 text-center">
          <h1 className="font-h1 text-kiar-black mb-4">Página no encontrada</h1>
          <Link
            to="/"
            className="text-kiar-cherry hover:underline font-body"
          >
            Volver al inicio
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 md:pt-32 pb-24">
        <div className="max-w-legal mx-auto px-container-pad-mobile md:px-container-pad">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-caption text-kiar-smoke hover:text-kiar-black transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            Volver al inicio
          </Link>

          <h1 className="font-h1 font-semibold text-kiar-black mb-2">
            {content.title}
          </h1>
          <p className="font-caption text-kiar-smoke mb-10">
            {content.updated}
          </p>

          <LegalAccordion items={content.items} />
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
