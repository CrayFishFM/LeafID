import { getUser } from '@/lib/auth';
import { submissionImage } from '@/lib/community';

export async function GET(_req: Request, ctx: RouteContext<'/api/photos/[id]'>) {
  const { id } = await ctx.params;
  if (!/^[0-9a-f-]{36}$/.test(id)) return new Response('Not found', { status: 404 });
  const image = await submissionImage(id);
  if (!image) return new Response('Not found', { status: 404 });
  // A photo an admin removed is only shown to admins (to review it) and to its uploader.
  if (image.status === 'rejected') {
    const user = await getUser();
    if (!user || (user.role !== 'admin' && user.id !== image.userId)) return new Response('Not found', { status: 404 });
  }
  return new Response(new Uint8Array(image.data), {
    headers: {
      'Content-Type': image.mime,
      // Verified photos are settled; anything else may still be removed, so only the viewer's browser keeps it, briefly.
      'Cache-Control': image.status === 'verified' ? 'public, max-age=86400' : 'private, max-age=600',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
