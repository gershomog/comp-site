import { site } from '@/config/site';
import type { ImageKey } from '@/content/media';
import { Button } from './Button';
import { PhotoHero } from './PhotoHero';

type Props = {
  sent: boolean;
  thanks: { title: string; text: string };
  image: ImageKey;
  form: { label: string; href: string };
};

/** Where visitors without JavaScript arrive after sending a form. Everyone else gets the answer inside the form. */
export function FormResultPage({ sent, thanks, image, form }: Props) {
  return (
    <PhotoHero
      title={sent ? thanks.title : 'We could not send this'}
      intro={sent ? thanks.text : `Go back, check the form and try again, or email us at ${site.contact.email}.`}
      image={image}
    >
      <Button href={sent ? '/' : form.href} variant="secondary" className="focus-visible:outline-white">
        {sent ? 'Go to homepage' : form.label}
      </Button>
    </PhotoHero>
  );
}
