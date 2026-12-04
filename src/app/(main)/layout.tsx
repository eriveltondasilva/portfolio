import { ProfileHeader } from '@/components/layout/profile-header';
import { TabsNav } from '@/components/layout/tabs-nav';

export default function MainLayout({ children }: LayoutProps<'/'>) {
  return (
    <div className='mx-auto max-w-3xl px-4 py-10 md:px-8 md:py-12'>
      <ProfileHeader />
      <TabsNav />

      <main className='pt-8'>{children}</main>
    </div>
  );
}
