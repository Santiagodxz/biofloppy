import { LECCIONES, leccionesDe, MODULOS, PISTAS, REGIONES } from "@biofloppy/content";
import Link from "next/link";
import { tarjetaDe } from "@/features/curso/curso";
import { Ilustracion } from "@/features/curso/Escena";
import { Campo } from "@/features/portada/Campo";
import { AvisoBorrador } from "@/ui/AvisoBorrador";
import { Enlace } from "@/ui/Boton";
import { Cabecera } from "@/ui/Cabecera";
import { Texto } from "@/ui/Texto";

export default function Portada() {
  return (
    <div className="overflow-x-clip">
      <Cabecera />
      <main>
        <section className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pt-6 pb-16 sm:px-8 lg:min-h-[calc(100dvh-5rem)] lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:pt-0 lg:pb-10">
          <div className="relative z-10">
            <h1 className="max-w-[9ch] text-[clamp(3.4rem,8.4vw,6.6rem)] leading-[0.92] font-extrabold tracking-[-0.045em]">
              Esta vez, el microbio eres tú
            </h1>
            <p className="mt-7 max-w-[46ch] text-lg text-suave sm:text-xl">
              Aprende microbiología y bioanálisis desde cero. Después recorre el cuerpo humano como
              una bacteria real e identifícala en el laboratorio.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Enlace href="/curso">Empezar el curso</Enlace>
              <Enlace href="/mapa" tono="borde">
                Abrir el mapa
              </Enlace>
            </div>
            <p className="mt-5 text-sm text-suave">
              Gratis y sin cuenta. El progreso se guarda en tu navegador.
            </p>
          </div>
          <div
            data-tema="oscuro"
            className="relative mx-auto aspect-square w-full max-w-[30rem] lg:max-w-none lg:w-[118%]"
          >
            <Campo />
            <div aria-hidden="true" className="absolute bottom-[13%] left-1/2 -translate-x-1/2">
              <div className="h-1.5 w-20 border-texto border-x-2 border-b-2" />
              <p className="dato mt-1.5 text-center text-sm">2 µm</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="titulo-curso" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <h2 id="titulo-curso" className="max-w-[18ch] text-4xl font-bold sm:text-5xl">
            Primero, las bases
          </h2>
          <p className="mt-5 max-w-prose text-lg text-suave">
            {LECCIONES.length} lecciones cortas para quien nunca ha visto el tema. Cada una termina
            con las manos en algo: medir un halo, girar una centrífuga, buscar una bacteria.
          </p>
          <ol className="mt-10 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {MODULOS.map((m) => {
              const primera = leccionesDe(m.id)[0];
              return (
                <li key={m.id}>
                  <Link href={`/curso/${primera?.id ?? ""}`} className="group block rounded-2xl">
                    {primera && (
                      <Ilustracion
                        figura={m.figura}
                        tema={tarjetaDe(primera).tema}
                        nombres={false}
                        className="transition-transform duration-300 group-hover:-translate-y-1"
                      />
                    )}
                    <h3 className="mt-4 text-xl font-bold decoration-2 decoration-violeta underline-offset-4 group-hover:underline">
                      <span className="text-suave">{m.numero}</span> {m.titulo}
                    </h3>
                  </Link>
                  <p className="mt-1.5 text-suave">{m.resumen}</p>
                </li>
              );
            })}
          </ol>
        </section>

        <section aria-labelledby="titulo-dos" className="border-linea border-t bg-panel">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <h2 id="titulo-dos" className="max-w-[17ch] text-4xl font-bold sm:text-5xl">
              Lo que te salva es lo que te delata
            </h2>
            <p className="mt-5 max-w-prose text-lg text-suave">
              Cada misión se vive dos veces. Las armas que usas para sobrevivir son las pistas que
              después buscas en el laboratorio. Así va la primera, en el estómago:
            </p>
            <table className="mt-10 w-full border-collapse text-left text-base sm:text-lg">
              <thead>
                <tr className="border-linea border-b-2 text-sm">
                  <th className="w-1/2 py-3 pr-6 font-semibold text-lugol">Eres el microbio</th>
                  <th className="py-3 font-semibold text-metileno">Eres el profesional</th>
                </tr>
              </thead>
              <tbody>
                {PISTAS.slice(0, 3).map((p) => (
                  <tr key={p.recorrido} className="border-linea border-b align-top">
                    <td className="py-5 pr-6">{p.recorrido}</td>
                    <td className="py-5">{p.laboratorio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="titulo-regiones" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <h2 id="titulo-regiones" className="text-4xl font-bold sm:text-5xl">
            Nueve regiones, un cuerpo
          </h2>
          <p className="mt-5 max-w-prose text-lg text-suave">
            El estómago ya se puede jugar. Las demás están en preparación y cubren las materias de
            la carrera.
          </p>
          <ul className="mt-10 grid gap-x-12 sm:grid-cols-2">
            {REGIONES.map((r) => (
              <li
                key={r.id}
                className="flex items-baseline justify-between gap-6 border-linea border-b py-4"
              >
                <div>
                  <h3 className={`text-xl font-bold ${r.disponible ? "text-lugol" : ""}`}>
                    {r.nombre}
                    {r.disponible && (
                      <span className="font-normal font-texto text-base"> (disponible)</span>
                    )}
                  </h3>
                  <p className="text-suave">
                    <Texto>{r.microbios.join(", ")}</Texto>
                  </p>
                </div>
                <p className="text-right text-sm text-suave">{r.materias.join(", ")}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="border-linea border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-10 sm:px-8 md:flex-row md:items-start md:justify-between">
          <AvisoBorrador className="max-w-xl" />
          <Link
            href="/creditos"
            className="inline-flex min-h-11 items-center underline decoration-linea underline-offset-4 hover:decoration-violeta"
          >
            Fuentes y créditos
          </Link>
        </div>
      </footer>
    </div>
  );
}
