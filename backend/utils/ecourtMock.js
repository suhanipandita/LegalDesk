// eCourt Mock Service to simulate case status and hearing updates
export const getMockCaseUpdate = (caseNo) => {
  const statuses = ['hearing', 'pending', 'in-progress', 'judgment-reserved', 'disposed'];
  const status = statuses[Math.floor(Math.random() * statuses.length)];
  
  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + Math.floor(Math.random() * 30 + 7)); // Next hearing between 7-37 days

  return {
    caseNo,
    status,
    nextHearingDate: status === 'disposed' ? null : nextDate,
    lastChecked: new Date(),
    updateMessage: `Update from eCourts for Case ${caseNo}: Current status is ${status}.`
  };
};

export const syncCaseWithECourt = async (caseItem) => {
  const update = getMockCaseUpdate(caseItem.caseNo);
  
  caseItem.status = update.status;
  caseItem.nextHearingDate = update.nextHearingDate;
  
  return await caseItem.save();
};
