export default function SectionHeading({ title, note }: { title: string; note: string }) {
  return (
    <div className="page-head">
      <h1>{title}</h1>
      <p>{note}</p>
    </div>
  );
}
