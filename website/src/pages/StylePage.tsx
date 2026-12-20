import { LookSection } from '../components/style/LookSection';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { content } from '../config/content';
import { styleLooks } from '../config/style';
import { sortLooks } from '../lib/style';

export function StylePage() {
  const looks = sortLooks(styleLooks);
  return (
    <Container className="py-12 sm:py-20">
      <PageHeader
        eyebrow={content.style.eyebrow}
        title={content.style.title}
        subtitle={content.style.subtitle}
      />
      <p className="mx-auto mt-6 max-w-xl text-center text-sm text-taupe-deep">
        {content.style.disclosure}
      </p>

      <div className="mt-12 flex flex-col gap-20 sm:mt-16 sm:gap-28">
        {looks.map((look, index) => (
          <LookSection key={look.id} look={look} reverse={index % 2 === 1} />
        ))}
      </div>
    </Container>
  );
}
