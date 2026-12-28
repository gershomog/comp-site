import { renderToStaticMarkup } from 'react-dom/server';
import { FormattedText } from '@/components/FormattedText';
import { PositionList } from '@/components/PositionList';

test('formats paragraphs and lists and never injects markup', () => {
  const html = renderToStaticMarkup(<FormattedText text={'Intro\n\n- One\n- Two\n\n<script>x</script>'} />);
  expect(html).toContain('<p>Intro</p>');
  expect(html).toContain('<li>One</li><li>Two</li>');
  expect(html).not.toContain('<script>');
});

test('handles Windows line endings and a list right after a sentence', () => {
  const html = renderToStaticMarkup(<FormattedText text={'You will:\r\n- One\r\n- Two'} />);
  expect(html).toContain('<p>You will:</p>');
  expect(html).toContain('<li>One</li><li>Two</li>');
});

test('says so when nothing is open', () => {
  expect(renderToStaticMarkup(<PositionList positions={[]} />)).toContain(
    'We have no open positions right now, but we are always glad to hear from talented people.',
  );
});
