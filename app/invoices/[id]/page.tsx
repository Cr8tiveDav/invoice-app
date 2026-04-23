import Invoice from '@/components/invoice/Invoice';

interface Param {
  params: Promise<{ id: string }>;
}

const InvoicePage = async ({ params }: Param) => {
  const { id } = await params;

  console.log('Invoice page ID:');
  return <Invoice id={id} />;
};

export default InvoicePage;
