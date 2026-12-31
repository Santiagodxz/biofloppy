import { CASO_ESTOMAGO, LEYENDA_RECEPTOR, MICROBIOS, PASOS_GRAM, PISTAS } from "@biofloppy/content";
import type { Metadata } from "next";
import { AvisoBorrador } from "@/ui/AvisoBorrador";
import { Enlace } from "@/ui/Boton";
import { Cabecera } from "@/ui/Cabecera";
import { Fuentes } from "@/ui/Fuentes";
import { Texto } from "@/ui/Texto";

export const metadata: Metadata = { title: "Modo estudio: estómago" };

const CLAVES = [CASO_ESTOMAGO.muestra, CASO_ESTOMAGO.suspension, CASO_ESTOMAGO.informe];

export default function Pagina() {
  const microbio = MICROBIOS.find((m) => m.id === "helicobacter-pylori");
  return (
    <div data-tema="claro" className="min-h-dvh bg-fondo text-texto">
      <Cabecera />
      <main className="mx-auto max-w-3xl px-5 pt-8 pb-20 sm:px-8">
        <h1 className="text-4xl font-bold sm:text-5xl">
          <em>Helicobacter pylori</em> en el estómago
        </h1>
        <p className="mt-4 max-w-prose text-lg text-suave">
          El contenido de la misión en texto, sin 3D ni tiempo.
        </p>
        <AvisoBorrador className="mt-5" />

        <h2 className="mt-12 text-3xl font-bold">Ficha</h2>
        <dl className="mt-5">
          {microbio?.rasgos.map((r) => (
            <div
              key={r.nombre}
              className="border-linea border-b py-5 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-6"
            >
              <dt className="font-semibold">{r.nombre}</dt>
              <dd>
                <Texto>{r.dato.texto}</Texto>
                <Fuentes ids={r.dato.fuentes} />
              </dd>
            </div>
          ))}
          <div className="border-linea border-b py-5 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-6">
            <dt className="font-semibold">Lewis b</dt>
            <dd>
              {LEYENDA_RECEPTOR.texto}
              <Fuentes ids={LEYENDA_RECEPTOR.fuentes} />
            </dd>
          </div>
        </dl>

        <h2 className="mt-14 text-3xl font-bold">Del cuerpo al laboratorio</h2>
        <ul className="mt-5 flex flex-col gap-4">
          {PISTAS.map((p) => (
            <li key={p.recorrido} className="max-w-prose">
              <strong>{p.recorrido}.</strong> {p.laboratorio}.
            </li>
          ))}
        </ul>

        <h2 className="mt-14 text-3xl font-bold">Tinción de Gram</h2>
        <section
          aria-label="Pasos de la tinción de Gram"
          // biome-ignore lint/a11y/noNoninteractiveTabindex: deja desplazar la tabla con el teclado
          tabIndex={0}
          className="mt-5 overflow-x-auto"
        >
          <table className="w-full min-w-xl border-collapse text-left">
            <thead>
              <tr className="border-linea border-b-2 text-sm text-suave">
                <th className="py-2 pr-4 font-semibold">Reactivo</th>
                <th className="py-2 pr-4 font-semibold">Tiempo</th>
                <th className="py-2 pr-4 font-semibold">Función</th>
                <th className="py-2 pr-4 font-semibold">Grampositiva</th>
                <th className="py-2 font-semibold">Gramnegativa</th>
              </tr>
            </thead>
            <tbody>
              {PASOS_GRAM.map((p) => (
                <tr key={p.id} className="border-linea border-b align-top">
                  <th scope="row" className="py-3 pr-4 font-semibold">
                    {p.reactivo}
                  </th>
                  <td className="dato py-3 pr-4 whitespace-nowrap">{p.segundos} s</td>
                  <td className="py-3 pr-4">{p.funcion}</td>
                  <td className="py-3 pr-4">{p.efectoPositivo}</td>
                  <td className="py-3">{p.efectoNegativo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <Fuentes ids={["reynoso-gram"]} />

        <h2 className="mt-14 text-3xl font-bold">Decisiones del caso</h2>
        {CLAVES.map((d) => {
          const buena = d.opciones.find((o) => o.acierto);
          return (
            <section key={d.id} className="border-linea border-b py-6">
              <h3 className="text-xl font-bold">
                <Texto>{d.pregunta}</Texto>
              </h3>
              <p className="mt-3 max-w-prose">
                <strong>
                  <Texto>{buena?.texto ?? ""}</Texto>
                </strong>{" "}
                <Texto>{buena?.respuesta ?? ""}</Texto>
              </p>
              <Fuentes ids={d.fuentes} />
            </section>
          );
        })}
        <Enlace href="/repaso" className="mt-10">
          Comprobar lo aprendido
        </Enlace>
      </main>
    </div>
  );
}
