import ServiceDetail from '@/components/ServiceDetail';
import { services } from '@/data/services';

export default function BusinessAutomationPage() {
  return <ServiceDetail service={services.find((s) => s.slug === 'business-automation')!} />;
}
