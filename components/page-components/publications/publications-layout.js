import PublicationsContent from './publications-content';

function PublicationsLayout({ publications }) {
  return (
    <div className="flex flex-col items-center pt-24 pb-32">
      <PublicationsContent publications={publications} />
    </div>
  );
}

export default PublicationsLayout;
