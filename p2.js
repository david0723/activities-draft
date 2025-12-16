const ACTIVITIES = [
  { person: "Alice", distance: 12.5, type: "run", week: "W01" },
  { person: "Bob", distance: 8.0, type: "run", week: "W01" },
  { person: "Carol", distance: 15.0, type: "run", week: "W01" },
  { person: "Alice", distance: 2.0, type: "swim", week: "W01" },
  { person: "David", distance: 3.5, type: "swim", week: "W01" },
  { person: "Alice", distance: 18.0, type: "run", week: "W02" },
  { person: "Bob", distance: 22.0, type: "run", week: "W02" },
  { person: "Carol", distance: 10.0, type: "run", week: "W02" },
  { person: "David", distance: 5.0, type: "run", week: "W02" },
  { person: "Bob", distance: 1.5, type: "swim", week: "W02" },
  { person: "Carol", distance: 4.0, type: "swim", week: "W02" },
  { person: "Alice", distance: 25.0, type: "run", week: "W03" },
  { person: "Bob", distance: 15.0, type: "run", week: "W03" },
  { person: "Carol", distance: 20.0, type: "run", week: "W03" },
  { person: "David", distance: 12.0, type: "run", week: "W03" },
  { person: "Eve", distance: 8.0, type: "run", week: "W03" },
  { person: "Alice", distance: 3.0, type: "swim", week: "W03" },
  { person: "David", distance: 5.0, type: "swim", week: "W03" },
  { person: "Eve", distance: 2.5, type: "swim", week: "W03" },
  { person: "Alice", distance: 30.0, type: "run", week: "W04" },
  { person: "Bob", distance: 28.0, type: "run", week: "W04" },
  { person: "Carol", distance: 18.0, type: "run", week: "W04" },
  { person: "David", distance: 10.0, type: "run", week: "W04" },
  { person: "Bob", distance: 2.0, type: "swim", week: "W04" },
  { person: "Carol", distance: 5.5, type: "swim", week: "W04" },
  { person: "Eve", distance: 3.0, type: "swim", week: "W04" },
  { person: "Alice", distance: 35.0, type: "run", week: "W05" },
  { person: "Bob", distance: 20.0, type: "run", week: "W05" },
  { person: "Carol", distance: 25.0, type: "run", week: "W05" },
  { person: "David", distance: 15.0, type: "run", week: "W05" },
  { person: "Eve", distance: 12.0, type: "run", week: "W05" },
  { person: "Alice", distance: 4.0, type: "swim", week: "W05" },
  { person: "David", distance: 6.0, type: "swim", week: "W05" },
  { person: "Eve", distance: 4.5, type: "swim", week: "W05" },
  { person: "Alice", distance: 20.0, type: "bike", week: "W01" },
  { person: "Bob", distance: 15.0, type: "bike", week: "W01" },
  { person: "Carol", distance: 25.0, type: "bike", week: "W02" },
  { person: "David", distance: 18.0, type: "bike", week: "W02" },
  { person: "Alice", distance: 30.0, type: "bike", week: "W03" },
  { person: "Bob", distance: 22.0, type: "bike", week: "W03" },
  { person: "Eve", distance: 12.0, type: "bike", week: "W03" },
  { person: "Carol", distance: 35.0, type: "bike", week: "W04" },
  { person: "David", distance: 28.0, type: "bike", week: "W04" },
  { person: "Alice", distance: 40.0, type: "bike", week: "W05" },
  { person: "Bob", distance: 32.0, type: "bike", week: "W05" },
  { person: "Eve", distance: 20.0, type: "bike", week: "W05" },
];

function getAveragePerPerson(activities) {
  const personData = {};

  for (const a of activities) {
    if (!personData[a.person]) {
      personData[a.person] = { total: 0, count: 0 };
    }
    personData[a.person].total += a.distance;
    personData[a.person].count += 1;
  }

  return Object.entries(personData)
    .map(([person, { total, count }]) => ({
      person,
      average: Math.round((total / count) * 10) / 10,
    }))
    .sort((a, b) => b.average - a.average);
}

function getPersonalBests(activities) {
  const bests = {};

  for (const a of activities) {
    if (!bests[a.person] || a.distance > bests[a.person]) {
      bests[a.person] = a.distance;
    }
  }

  return Object.entries(bests)
    .map(([person, best]) => ({ person, best }))
    .sort((a, b) => b.best - a.best);
}

function getTop3Appearances(activities) {
  const byWeek = Object.groupBy(activities, (a) => a.week);

  const appearances = {};

  for (const weekActivities of Object.values(byWeek)) {
    const personTotals = {};
    for (const a of weekActivities) {
      personTotals[a.person] = (personTotals[a.person] || 0) + a.distance;
    }

    const top3 = Object.entries(personTotals)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([person]) => person);

    for (const person of top3) {
      appearances[person] = (appearances[person] || 0) + 1;
    }
  }

  return Object.entries(appearances)
    .map(([person, count]) => ({ person, count }))
    .sort((a, b) => b.count - a.count);
}

function getParticipationRatePerWeek(activities) {
  // Get all unique participants across all weeks
  const allParticipants = new Set();
  for (const a of activities) {
    allParticipants.add(a.person);
  }
  const totalParticipants = allParticipants.size;

  // Group by week and count unique participants per week
  const byWeek = Object.groupBy(activities, (a) => a.week);

  const participationRates = {};
  for (const [week, weekActivities] of Object.entries(byWeek)) {
    const weekParticipants = new Set();
    for (const a of weekActivities) {
      weekParticipants.add(a.person);
    }
    participationRates[week] = `${weekParticipants.size} out of ${totalParticipants}`;
  }

  return participationRates;
}

function generateStatistics(activities) {
  // Extract unique activity types dynamically
  const activityTypes = [...new Set(activities.map((a) => a.type))].sort();

  // Build statistics for each activity type
  const statsByType = activityTypes.reduce((acc, type) => {
    const filtered = activities.filter((a) => a.type === type);
    acc[type] = {
      activities: filtered,
      total: filtered.reduce((sum, a) => sum + a.distance, 0),
      count: filtered.length,
    };
    return acc;
  }, {});

  // Generate dynamic console log
  const summaryParts = activityTypes.map((type) => {
    const { count, total } = statsByType[type];
    const typeName = type.charAt(0).toUpperCase() + type.slice(1) + "s";
    return `${typeName}: ${count}, ${total}km`;
  });
  console.log(summaryParts.join(". "));

  return {
    teamTotals: activityTypes.reduce((acc, type) => {
      acc[type] = Math.round(statsByType[type].total);
      return acc;
    }, {}),
    participationRatePerWeek: getParticipationRatePerWeek(activities),
    personal: {
      averagePerPerson: activityTypes.reduce((acc, type) => {
        acc[type] = getAveragePerPerson(statsByType[type].activities);
        return acc;
      }, {}),
      personalBests: activityTypes.reduce((acc, type) => {
        acc[type] = getPersonalBests(statsByType[type].activities);
        return acc;
      }, {}),
      top3Appearances: activityTypes.reduce((acc, type) => {
        acc[type] = getTop3Appearances(statsByType[type].activities);
        return acc;
      }, {}),
    },
  };
}

const stats = generateStatistics(ACTIVITIES);
console.log("\n=== Statistics ===\n");
console.log(JSON.stringify(stats, null, 2));
