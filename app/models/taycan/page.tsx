import { ModelPage } from '../../components/ModelPage';

export default function TaycanPage() {
  return (
    <ModelPage
      name="Taycan"
      tagline="All-electric force with a pulse of pure Porsche DNA."
      image="https://images.unsplash.com/photo-1507136566006-cfc505b114fc?q=80&w=1974&auto=format&fit=crop"
      stats={[
        { label: '0-100 km/h', value: '2.6s' },
        { label: 'Range', value: '500 km' },
        { label: 'Charge', value: '18 min' }
      ]}
    />
  );
}
