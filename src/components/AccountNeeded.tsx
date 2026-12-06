import Link from 'next/link';

/** Shown to guests on community features that need a real account (uploading and voting). */
export function AccountNeeded({ action }: { action: string }) {
  return (
    <div className="card empty stack" style={{ alignItems: 'center' }}>
      <p>Create a free account to {action}. Your quiz progress comes with you.</p>
      <div className="row" style={{ gap: '0.5rem', justifyContent: 'center' }}>
        <Link href="/sign-up" className="btn btn-primary">Create an account</Link>
        <Link href="/sign-in" className="btn">Sign in</Link>
      </div>
    </div>
  );
}
