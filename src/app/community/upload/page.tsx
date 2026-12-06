import { UploadForm } from '@/components/UploadForm';
import { AccountNeeded } from '@/components/AccountNeeded';
import { GuestGate } from '@/components/GuestGate';
import { getUser } from '@/lib/auth';
import { plantnetEnabled } from '@/lib/plantnet';

export default async function UploadPage() {
  const user = await getUser();
  if (!user) return <GuestGate />;
  if (user.isAnonymous) return <AccountNeeded action="upload leaf photos" />;
  return <UploadForm isAdmin={user.role === 'admin'} canIdentify={plantnetEnabled} />;
}
