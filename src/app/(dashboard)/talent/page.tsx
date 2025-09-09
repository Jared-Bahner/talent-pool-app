import { prisma } from '@/lib/db';
import { DataTable } from '@/components/tables/DataTable';

export default async function TalentPage() {
  const profiles = await prisma.profile.findMany({
    include: { user: true },
  });

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Talent Pool</h1>
      <DataTable
        data={profiles.map(p => ({
          id: p.id,
          name: `${p.firstName ?? ''} ${p.lastName ?? ''}`.trim(),
          email: p.user?.email ?? '',
          location: p.location ?? '',
          availability: p.availabilityStatus,
        }))}
        columns={[
          { key: 'name', header: 'Name' },
          { key: 'email', header: 'Email' },
          { key: 'location', header: 'Location' },
          { key: 'availability', header: 'Availability' },
        ]}
      />
    </main>
  );
}




