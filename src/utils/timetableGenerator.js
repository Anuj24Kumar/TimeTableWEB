/**
 * Simple "AI-inspired" algorithm to distribute subjects across a week.
 * @param {Array} subjects - Array of objects: { id, name, teacher, hoursPerWeek }
 * @param {Object} config - { daysPerWeek, periodsPerDay }
 * @returns {Array} - Generated timetable grid (array of days, each an array of periods)
 */
export const generateTimetable = (subjects, config = { daysPerWeek: 5, periodsPerDay: 6 }) => {
  const { daysPerWeek, periodsPerDay } = config;
  
  // Create an empty grid
  const grid = Array.from({ length: daysPerWeek }, () => Array(periodsPerDay).fill(null));
  
  // Create a pool of all classes to be scheduled
  let classPool = [];
  subjects.forEach(subject => {
    for (let i = 0; i < parseInt(subject.hoursPerWeek) || 0; i++) {
      classPool.push({ ...subject });
    }
  });

  // Shuffle the pool to get a random distribution
  classPool.sort(() => Math.random() - 0.5);

  // Attempt to distribute classes evenly, avoiding the same class back-to-back if possible
  for (let d = 0; d < daysPerWeek; d++) {
    for (let p = 0; p < periodsPerDay; p++) {
      if (classPool.length === 0) break;
      
      // Try to find a class that isn't the same as the previous period
      let selectedIndex = 0;
      if (p > 0 && grid[d][p - 1]) {
        const prevClassId = grid[d][p - 1].id;
        selectedIndex = classPool.findIndex(c => c.id !== prevClassId);
        // If all remaining classes are the same as prev, just take the first
        if (selectedIndex === -1) selectedIndex = 0;
      }

      grid[d][p] = classPool.splice(selectedIndex, 1)[0];
    }
  }

  // If there are still classes left, it means the grid is too small
  if (classPool.length > 0) {
    console.warn(`${classPool.length} classes could not be scheduled due to lack of periods.`);
  }

  return grid;
};
