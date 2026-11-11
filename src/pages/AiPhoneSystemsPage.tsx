import ServiceDetail from '@/components/ServiceDetail';
import { services } from '@/data/services';

export default function AiPhoneSystemsPage() {
  return <ServiceDetail service={services.find((s) => s.slug === 'ai-phone-systems')!} />;
}
