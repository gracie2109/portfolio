import FadeSection from "../animation/FadeSection";
import RevealText from "../animation/RevealText";
import { getServerT } from "../../i18n/getServerT";

export default async function About() {
  const { t } = await getServerT();
  const renderHeading = () => {
    const parts = t("about.heading").split("{accent}");
    return <>{parts[0]}<span className="accent">{t("about.headingAccent")}</span>{parts[1]}</>;
  };

  return (
    <section id="about" className="section about-section">
      <div className="section-inner">
        <FadeSection>
          <span className="section-tag">{t("about.tag")}</span>
        </FadeSection>
        <RevealText className="section-heading" delay={0.1}>
          {renderHeading()}
        </RevealText>
        <FadeSection delay={0.3}>
          <p className="about-text">
            {t("about.text1")}
          </p>
        </FadeSection>
        <FadeSection delay={0.4}>
          <p className="about-text">{t("about.text2")}</p>
        </FadeSection>
        <FadeSection delay={0.4}>
          <p className="about-text">{t("about.text3")}</p>
        </FadeSection>
      </div>
    </section>
  );
}
