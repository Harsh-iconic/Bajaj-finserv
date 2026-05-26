export const formatAge = (minutes) => {
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const remainingMins = minutes % 60;
  if (hours < 24) return `${hours}h ${remainingMins}m`;
  const days = Math.floor(hours / 24);
  return `${days}d ${hours % 24}h`;
};

export const getPriorityColor = (priority) => {
  switch (priority) {
    case 'urgent': return 'var(--color-priority-urgent)';
    case 'high': return 'var(--color-priority-high)';
    case 'medium': return 'var(--color-priority-medium)';
    case 'low': return 'var(--color-priority-low)';
    default: return 'var(--color-text-secondary)';
  }
};
