import { ModelPage } from '../../components/ModelPage';

export default function CayennePage() {
  return (
    <ModelPage
      name="Cayenne"
      tagline="Performance SUV sculpted for grand touring, crafted for every horizon."
      image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2070&auto=format&fit=crop"
      stats={[
        { label: '0-100 km/h', value: '4.6s' },
        { label: 'Power Output', value: '540 hp' },
        { label: 'Drive', value: 'AWD' }
      ]}
    />
  );
}
