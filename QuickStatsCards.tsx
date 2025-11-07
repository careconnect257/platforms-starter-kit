import QuickStatsCards from '../QuickStatsCards';

export default function QuickStatsCardsExample() {
  return (
    <div className="p-6 max-w-sm">
      <QuickStatsCards
        totalForwards={1247}
        successRate={98}
        activeDomains={5}
      />
    </div>
  );
}
