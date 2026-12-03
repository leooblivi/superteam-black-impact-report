export function calculatePerkCapacity(model) {
  const sum = entries => entries.reduce((total, entry) => total +
    (entry.amount ?? 0) * (entry.unit === 'builder' ? model.buildersPerTeam : 1), 0);
  const free = sum(model.free);
  const discounts = sum(model.discounts);
  const perTeam = free + discounts;
  return {free, discounts, perTeam, total: perTeam * model.teamCount};
}
