import PublicationsContent from './publications-content';

function PublicationsLayout({ publications }) {
  return (
    <div className="pt-4 pb-32">
      <PublicationsContent publications={publications} />
    </div>
  );
}

export default PublicationsLayout;
