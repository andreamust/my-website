import Link from 'next/link';
import Seo from '../components/seo/seo';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" path="/404" noindex />
      <div className="flex flex-col items-center justify-center h-full gap-8 px-6 text-center">
        <p className="font-modernMono text-cerise">andreapoltronieri@website 🎸 $ cd ???</p>
        <h1 className="font-modernBold text-6xl">404</h1>
        <p className="text-xl">
          This chord isn&apos;t in the progression. Try the{' '}
          <Link href="/">home page</Link> or the <Link href="/publications">publications</Link>.
        </p>
      </div>
    </>
  );
}
