const validTransitions = {
  NEW: ['ASSIGNED'],
  ASSIGNED: ['IN_PROGRESS'],
  IN_PROGRESS: ['WAITING_FOR_USER', 'RESOLVED'],
  WAITING_FOR_USER: ['IN_PROGRESS'],
  RESOLVED: ['CLOSED'],
  CLOSED: [],
};

function canTransition(currentStatus, nextStatus) {
  return validTransitions[currentStatus] && validTransitions[currentStatus].includes(nextStatus);
}

module.exports = { canTransition, validTransitions };
