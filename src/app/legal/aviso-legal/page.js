import DocumentoLegal from "@/components/DocumentoLegal";

export const metadata = {
  title: "Aviso Legal | DediLove",
};

export default function AvisoLegalPage() {
  return (
    <DocumentoLegal titulo="Aviso Legal" actualizado="25 de noviembre de 2026">
      <p>
        En cumplimiento del deber de información de la normativa aplicable de
        servicios de la sociedad de la información y comercio electrónico
        (LSSI-CE), se informan los datos identificativos del responsable de{" "}
        <strong>DediLove</strong>:
      </p>
      <ul className="list-disc pl-5 space-y-1">
        <li><strong>Titular / Responsable: </strong>Emanuel Rodriguez Baltazar</li>
        <li><strong>NIF / CIF:</strong> Z2051868C</li>
        <li><strong>Domicilio:</strong> Rua Recreo 88, A Coruña, 15680, España</li>
        <li><strong>Correo electrónico:</strong> dedilovee@gmail.com</li>
        <li><strong>Sitio web:</strong> https://dedilovee.netlify.app</li>
      </ul>
      <h2 className="text-lg font-bold pt-2">Condiciones de uso</h2>
      <p>
        El acceso y uso de <strong>DediLove</strong> atribuye la condición de
        usuario e implica la aceptación de este Aviso Legal, los Términos y
        Condiciones, la Política de Privacidad y la Política de Cookies. El
        titular podrá modificar funcionalidades, límites técnicos o condiciones
        para mantener o mejorar el servicio.
      </p>
      <h2 className="text-lg font-bold pt-2">Propiedad intelectual</h2>
      <p>
        El código, diseño, marcas, logotipos y estructura de{" "}
        <strong>DediLove</strong> pertenecen a Emanuel Rodriguez Baltazar
        o cuentan con licencia de uso. Queda prohibida su reproducción o
        explotación no autorizada.
      </p>
      <p>
        Los usuarios conservan los derechos sobre los textos e imágenes que
        publican en <strong>DediLove</strong> y conceden al titular una licencia no
        exclusiva y gratuita para alojarlos, reproducirlos y mostrarlos dentro del
        servicio, únicamente con la finalidad de prestarlo.
      </p>

      <h2 className="text-lg font-bold pt-2">Contenido publicado por los usuarios</h2>
      <p>
        <strong>DediLove</strong> permite a los usuarios publicar dedicatorias,
        textos e imágenes. Cada usuario es el único responsable del contenido que
        publica y declara que tiene derecho a hacerlo y que no vulnera derechos de
        terceros (honor, intimidad, propia imagen, propiedad intelectual o
        protección de datos). Queda prohibido publicar contenido ilegal, que
        incite al odio o a la violencia, que acose a otras personas o que muestre
        a terceros, en especial a menores, sin su consentimiento o el de sus
        representantes legales.
      </p>
      <p>
        El titular no supervisa previamente el contenido publicado por los
        usuarios, pero podrá retirarlo o bloquearlo y suspender las cuentas
        implicadas cuando tenga conocimiento de que es ilícito o incumple estas
        condiciones.
      </p>

      <h2 className="text-lg font-bold pt-2">Comunicación de contenido ilícito</h2>
      <p>
        Si consideras que algún contenido vulnera la ley o tus derechos, escribe a{" "}
        <strong>[CORREO DEL PROYECTO]</strong> indicando tus datos de contacto, el
        enlace o la dedicatoria afectada, una descripción de los motivos y, si
        procede, la documentación que acredite tu derecho. El titular revisará la
        comunicación y adoptará las medidas oportunas con la mayor diligencia
        posible.
      </p>

      <h2 className="text-lg font-bold pt-2">Álbumes privados</h2>
      <p>
        Las contraseñas de los álbumes privados las define su autor, que es quien
        decide con quién las comparte. El titular no se responsabiliza de los
        accesos que se produzcan por haber compartido la contraseña con terceros.
      </p>

      <h2 className="text-lg font-bold pt-2">Exclusión de garantías y responsabilidad</h2>
      <p>
        El servicio se ofrece tal como está. El titular no garantiza su
        disponibilidad continua ni la ausencia de errores, y no responde de los
        daños derivados de interrupciones, fallos técnicos, pérdida de contenidos
        o uso indebido del servicio por parte de los usuarios o de terceros, salvo
        en los casos en que la ley no permita excluir o limitar la responsabilidad.
        Se recomienda conservar una copia de los textos y fotografías que se
        suban.
      </p>

      <h2 className="text-lg font-bold pt-2">Enlaces y servicios de terceros</h2>
      <p>
        <strong>DediLove</strong> utiliza servicios de terceros, como la
        autenticación con Google (Firebase), el almacenamiento de imágenes
        (Cloudinary) y los pagos (PayPal). Cada uno de ellos se rige por sus propias
        condiciones y políticas de privacidad, y el titular no responde de su
        funcionamiento ni de sus contenidos.
      </p>

      <h2 className="text-lg font-bold pt-2">Legislación aplicable y jurisdicción</h2>
      <p>
        Este Aviso Legal se rige por la legislación española. Si eres consumidor,
        serán competentes los tribunales que determine la normativa de protección
        de consumidores y usuarios. Para el resto de usuarios, las partes se
        someten a los juzgados y tribunales de A Coruña, salvo que la ley
        establezca otro fuero.
      </p>

      <h2 className="text-lg font-bold pt-2">Modificaciones</h2>
      <p>
        El titular podrá modificar este Aviso Legal. La versión vigente es la
        publicada en esta página, con la fecha de última actualización indicada
        arriba.
      </p>
    </DocumentoLegal>
  );
}