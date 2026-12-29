//C:\Users\rc2ju\Desktop\GitHub\nextjs-dashboard-1\app\dashboard\invoices\[id]\edit\page.tsx
// This file added per Chapter 11.

import Form from '@/app/ui/invoices/edit-form';
import Breadcrumbs from '@/app/ui/invoices/breadcrumbs';
import { fetchInvoiceById, fetchCustomers } from '@/app/lib/data'; // mod. per 3. Fetch the specific invoice
import { notFound } from 'next/navigation'; // added Chapter 12

export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = params.id;
  // mod. per 3. Fetch the specific invoice
  const [invoice, customers] = await Promise.all([
    fetchInvoiceById(id),
    fetchCustomers(),
  ]);  
  
  // added Chapter 12
  if (!invoice) {
    notFound();
  }

  return (
    <main>
      <Breadcrumbs
        breadcrumbs={[
          { label: 'Invoices', href: '/dashboard/invoices' },
          {
            //http://localhost:3000/dashboard/invoices/{id}/edit
            //rendering(表示内容):
            label: 'Edit Invoice JK', 
            href: `/dashboard/invoices/${id}/edit`,
            active: true,
          },
        ]}
      />
      <Form invoice={invoice} customers={customers} />
    </main>
  );
}