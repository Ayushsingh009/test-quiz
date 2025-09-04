export default function Question({ question }) {
  return <h2 dangerouslySetInnerHTML={{ __html: question }} />;
}
