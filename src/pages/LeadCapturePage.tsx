import ServiceDetail from '@/components/ServiceDetail';
import { services } from '@/data/services';

export default function LeadCapturePage() {
  return <ServiceDetail service={services.find((s) => s.slug === 'lead-capture')!} />;
}
