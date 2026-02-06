import { ModelPage } from '../../components/ModelPage';

export default function NineElevenPage() {
  return (
    <ModelPage
      name="911"
      tagline="Rear-engine purity. Iconic silhouette. Precision sharpened for the modern era."
      image="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop"
      stats={[
        { label: '0-100 km/h', value: '3.2s' },
        { label: 'Top Speed', value: '330 km/h' },
        { label: 'Power Output', value: '650 hp' }
      ]}
    />
  );
}
