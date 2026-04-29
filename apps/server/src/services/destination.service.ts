import { prisma } from '../config/db';
import { notFound } from '../utils/http';

const destinationSelect = {
  id: true,
  slug: true,
  name: true,
  country: true,
  summary: true,
  description: true,
  heroImage: true,
};

export async function list() {
  return prisma.destination.findMany({
    orderBy: [{ country: 'asc' }, { name: 'asc' }],
    select: {
      ...destinationSelect,
      _count: { select: { tours: true } },
    },
  });
}

export async function getBySlug(slug: string) {
  const destination = await prisma.destination.findUnique({
    where: { slug },
    select: {
      ...destinationSelect,
      tours: {
        select: {
          id: true,
          slug: true,
          title: true,
          subtitle: true,
          summary: true,
          direction: true,
          durationDays: true,
          priceRub: true,
          heroImage: true,
          featured: true,
        },
        orderBy: [{ featured: 'desc' }, { priceRub: 'asc' }],
      },
    },
  });
  if (!destination) throw notFound('Направление не найдено');
  return destination;
}
