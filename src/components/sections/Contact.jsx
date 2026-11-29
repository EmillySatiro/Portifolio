import { useState } from "react";
import { contactMethods, formspreeEndpoint } from "../../data/portfolio";
import Icon from "../ui/Icon";
import { QR_PATH, QR_SIZE } from "./qrLinkedin";
import SentModal from "./SentModal";
import "./Contact.css";

const EMPTY_FORM = { name: "", email: "", message: "" };

// Copia o endereço sem o "mailto:" no caso do e-mail.
const copyValue = (link) => link.replace(/^mailto:/, "");

const TODAY = new Date().toLocaleDateString("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

// Letras do "Portfólio" do cartão, cada uma num ângulo (o ar recortado da referência)
const WORD = "Portfólio".split("");
const TILTS = [-12, 7, -5, 14, -9, 6, -14, 10, -6];

// Estrelinhas do verso
const STARS = [
  [8, 14],
  [88, 10],
  [70, 30],
  [16, 70],
  [92, 62],
  [48, 88],
  [30, 40],
  [78, 86],
];
const Star = ({ x, y, s = 1 }) => (
  <svg
    className="ct-star"
    style={{ left: `${x}%`, top: `${y}%`, "--s": s }}
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M12 1l2.6 7.4L22 9l-5.8 4.8L18 22l-6-4.4L6 22l1.8-8.2L2 9l7.4-.6z" />
  </svg>
);

/*
  Contato como papelaria de artista (referência: cartões de identidade e de visita de ilustradores).
  - Crachá "ID card" com a minha arte no lugar da foto; vira e mostra o verso com adesivos derivados dela.
  - Cartão de visita com QR para o LinkedIn e os canais (cada um com botão de copiar).
  - O formulário continua igual por dentro, agora como um cartão-postal com selo e carimbo.
*/
export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState("");
  const [flipped, setFlipped] = useState(false);

  const updateField = (e) =>
    setForm((data) => ({ ...data, [e.target.name]: e.target.value }));

  const copy = async (method) => {
    try {
      await navigator.clipboard.writeText(copyValue(method.link));
      setCopied(method.title);
      setTimeout(
        () => setCopied((current) => (current === method.title ? "" : current)),
        2500,
      );
    } catch {
      /* sem permissão para a área de transferência: ignora */
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("send-failed");
      setForm(EMPTY_FORM);
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err.message === "send-failed"
          ? "Ops! Ocorreu um erro ao enviar a mensagem. Por favor, tente novamente ou envie por e-mail."
          : "Ops! Ocorreu um erro de conexão. Por favor, tente novamente.",
      );
    }
  };

  return (
    <section id="contact" className="section contact pixel-edge">
      <div className="container">
        <header className="section-head contact__head">
          <p className="eyebrow" data-reveal>
            Contato
          </p>
          <h2
            className="section-title display"
            data-reveal
            style={{ "--delay": "0.08s" }}
          >
            Vamos conversar?
          </h2>
          <p
            className="section-lead"
            data-reveal
            style={{ "--delay": "0.12s" }}
          >
            Vamos conversar sobre o seu próximo projeto? Envie uma mensagem pelo
            cartão-postal ou use um dos canais.
          </p>
        </header>

        <div className="ct-desk">
          <div className="ct-cards">
            {/* Crachá: frente com a arte, verso com adesivos */}
            {/* O data-reveal fica num invólucro: a classe de "virado" é do React e apagaria a de revelar */}
            <div data-reveal style={{ "--delay": "0.14s" }}>
              <div className={`ct-id${flipped ? " is-flipped" : ""}`}>
                <div className="ct-id__inner">
                  <article
                    className="ct-id__face ct-id__front"
                    aria-hidden={flipped}
                  >
                    <p className="ct-id__code">
                      ID: #EM1LLY-S4T1R0
                      <br />
                      Nº: #01/02
                    </p>
                    <p className="ct-word" aria-label="Portfólio">
                      {WORD.map((l, i) => (
                        <span
                          key={i}
                          style={{ "--r": `${TILTS[i]}deg` }}
                          aria-hidden="true"
                        >
                          {l}
                        </span>
                      ))}
                    </p>
                    <p className="ct-id__sub">
                      ID <i /> card
                    </p>
                    <img
                      className="ct-id__photo"
                      src="/images/contact-id.webp"
                      alt=""
                      width="390"
                      height="400"
                      loading="lazy"
                    />
                    <dl className="ct-id__fields">
                      <div>
                        <dt>nome:</dt>
                        <dd>EMÍLLY SÁTIRO</dd>
                      </div>
                      <div>
                        <dt>curso:</dt>
                        <dd>
                          C. COMPUTAÇÃO <small>(UFPI)</small>
                        </dd>
                      </div>
                      <div>
                        <dt>função:</dt>
                        <dd>
                          FULL STACK<sup>®</sup> <small>(& UI/UX)</small>
                        </dd>
                      </div>
                      <div>
                        <dt>status:</dt>
                        <dd>ABERTA A PROJETOS</dd>
                      </div>
                    </dl>
                    <p className="ct-id__warn">
                      *feito pixel por pixel, cópia não autorizada*
                    </p>
                    <span className="ct-id__sign" aria-hidden="true">
                      Emílly
                    </span>
                    <p className="ct-id__date">{TODAY}</p>
                  </article>

                  <article
                    className="ct-id__face ct-id__back"
                    aria-hidden={!flipped}
                  >
                    {STARS.map(([x, y], i) => (
                      <Star key={i} x={x} y={y} s={i % 3 === 0 ? 1.3 : 1} />
                    ))}
                    <p className="ct-back__title">EMÍLLY</p>
                    <div className="ct-back__stickers">
                      {[1, 2, 3].map((n) => (
                        <img
                          key={n}
                          src={`/images/contact-sticker-${n}.webp`}
                          alt=""
                          width="300"
                          height="252"
                          loading="lazy"
                        />
                      ))}
                    </div>
                    <span className="ct-back__sign">emílly sátiro</span>
                  </article>
                </div>
                <button
                  type="button"
                  className="ct-id__flip"
                  onClick={() => setFlipped((f) => !f)}
                >
                  <span aria-hidden="true">↻</span>{" "}
                  {flipped ? "Ver a frente" : "Virar o cartão"}
                </button>
              </div>
            </div>

            {/* Cartão de visita: QR + canais em tinta de carimbo */}
            <article
              className="ct-biz"
              data-reveal
              style={{ "--delay": "0.2s" }}
            >
              <a
                className="ct-biz__qr"
                href={contactMethods.find((m) => m.title === "LinkedIn")?.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir o LinkedIn (o QR code leva para o mesmo perfil)"
              >
                <svg
                  viewBox={`-1 -1 ${QR_SIZE + 2} ${QR_SIZE + 2}`}
                  shapeRendering="crispEdges"
                  aria-hidden="true"
                >
                  <path d={QR_PATH} fill="currentColor" />
                </svg>
              </a>
              <div className="ct-biz__info">
                <h3 className="ct-biz__name">Fale comigo</h3>
                <ul className="ct-biz__list">
                  {contactMethods.map((method) => (
                    <li key={method.title}>
                      <a
                        href={method.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ct-biz__link"
                      >
                        <span className="ct-biz__label">
                          {method.title.toLowerCase()}
                        </span>
                        <span className="ct-biz__detail">{method.detail}</span>
                      </a>
                      <button
                        type="button"
                        className={`ct-biz__copy${copied === method.title ? " is-copied" : ""}`}
                        onClick={() => copy(method)}
                        aria-label={`Copiar ${method.title}`}
                        title={copied === method.title ? "Copiado!" : "Copiar"}
                      >
                        <Icon
                          name={copied === method.title ? "check" : "copy"}
                          size={15}
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>

          {/* Formulário como cartão-postal */}
          <form
            className="ct-post"
            onSubmit={handleSubmit}
            data-reveal
            style={{ "--delay": "0.18s" }}
          >
            <div className="ct-post__msg">
              <h3 className="ct-post__title">Envie uma mensagem</h3>
              {status === "error" && (
                <p className="contact__error" role="alert">
                  <Icon name="alert" size={18} /> {errorMessage}
                </p>
              )}
              <label htmlFor="contact-message" className="ct-post__label">
                Sua mensagem
              </label>
              <textarea
                id="contact-message"
                name="message"
                className="ct-post__lines"
                rows={7}
                placeholder="Descreva a sua ideia, projeto ou dúvida..."
                value={form.message}
                onChange={updateField}
                required
              />
            </div>

            <div className="ct-post__addr">
              <div className="ct-post__marks" aria-hidden="true">
                <span className="ct-post__postmark">
                  <span>PORTFÓLIO</span>
                  <strong>{new Date().getFullYear()}</strong>
                  <span>CORREIO PIXEL</span>
                </span>
                <span className="ct-post__stamp">
                  <img
                    src="/images/contact-sticker-3.webp"
                    alt=""
                    width="300"
                    height="252"
                    loading="lazy"
                  />
                </span>
              </div>

              <p className="ct-post__to">
                <span>Para:</span> Emílly Sátiro
              </p>

              <div className="ct-post__field">
                <label htmlFor="contact-name">De (seu nome)</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Ex: Maria Silva"
                  value={form.name}
                  onChange={updateField}
                  required
                />
              </div>
              <div className="ct-post__field">
                <label htmlFor="contact-email">Seu e-mail</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="seu@email.com"
                  value={form.email}
                  onChange={updateField}
                  required
                />
              </div>

              <button
                type="submit"
                className="pbtn pbtn--main ct-post__send"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Enviando..." : "Enviar mensagem"}
                <Icon name="send" size={16} />
              </button>
            </div>
          </form>
        </div>
      </div>

      {status === "sent" && <SentModal onClose={() => setStatus("idle")} />}
    </section>
  );
}
