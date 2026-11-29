import { Eyebrow } from "@/components/ui/eyebrow";
import { LeadForm } from "@/components/forms/lead-form";
import { messengers, site } from "@/config/site";

export function ContactsCta() {
  return (
    <section className="section pt-0" id="contacts">
      <div className="cta-final section">
        <div className="wrap">
          <div className="cta-grid">
            <div className="reveal">
              <Eyebrow onDark>Контакты</Eyebrow>
              <h2 className="mt-[1.4rem]">
                Давайте
                <br />
                найдём ваших
                <br />
                клиентов
              </h2>
              <p className="lead">
                Оставьте заявку — свяжемся, зададим пару вопросов и предложим, с каких каналов начать именно вам.
              </p>
              <div className="contacts">
                <div className="contact-row">
                  <span>Телефон</span>
                  <a href={site.phone.href}>{site.phone.display}</a>
                </div>
                <div className="contact-row">
                  <span>Почта</span>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </div>
                {messengers.length > 0 && (
                  <div className="contact-row">
                    <span>Мессенджеры</span>
                    <div className="messengers">
                      {messengers.map((m) => (
                        <a key={m.label} href={m.href} target="_blank" rel="noopener noreferrer">
                          {m.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
