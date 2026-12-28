import { companyVideo } from '@/content/media';
import { CompanyVideo } from './CompanyVideo';
import { Container } from './Container';

/** The company video in a section of its own, kept small because the recording is not very sharp. */
export function VideoSection() {
  return (
    <section className="bg-ink py-16 sm:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl text-white sm:text-4xl">{companyVideo.heading}</h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">{companyVideo.text}</p>
        </div>
        <div className="max-w-[35rem]">
          <CompanyVideo />
        </div>
      </Container>
    </section>
  );
}
