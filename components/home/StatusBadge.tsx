const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    paid: 'bg-[#33d69f14] text-[#33D69F]',
    pending: 'bg-[#ff8f0014] text-[#FF8F00]',
    draft:
      'bg-[#dfe3fa48] text-[#373B53] dark:bg-[#ffffff0f] dark:text-[#DFE3FA]',
  };

  const dotStyles: Record<string, string> = {
    paid: 'bg-[#33D69F]',
    pending: 'bg-[#FF8F00]',
    draft: 'bg-[#373B53] dark:bg-[#DFE3FA]',
  };

  const normalizedStatus = status.toLowerCase();

  return (
    <div
      className={`flex items-center justify-center gap-2 w-26 h-10 rounded-md font-bold capitalize ${styles[normalizedStatus]}`}
    >
      <span
        className={`w-2 h-2 align-super rounded-full ${dotStyles[normalizedStatus]}`}
      />
      <p>{status}</p>
    </div>
  );
};

export default StatusBadge;
