import CharityApp from '@/components/CharityApp';
import { getAllData } from '@/db/queries';

// This page reads live data straight from Postgres on every request — force
// dynamic rendering so it's never statically frozen at build time (Next would
// otherwise happily pre-render it once and serve that snapshot forever).
export const dynamic = 'force-dynamic';

export default async function Page() {
  const initialData = await getAllData();
  return <CharityApp initialData={initialData} />;
}
