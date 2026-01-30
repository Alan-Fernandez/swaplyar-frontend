import RequestAccessGuard from '@/src/modules/transactions/presentation/features/search-request/form/RequestAccessGuard';
import SolicitudFlowWrapper from '@/src/modules/transactions/presentation/features/search-request/form/SolicitudFlowWrapper';

const Page = () => {
  return (
    <RequestAccessGuard>
      <div className="flex items-center justify-center px-5 py-10 xs-phone:px-10">
        <SolicitudFlowWrapper />
      </div>
    </RequestAccessGuard>
  );
};

export default Page;
