const STORAGE_KEY = 'timetravel_saved_timetables';

export const saveTimetable = (timetableData) => {
  try {
    const existing = getSavedTimetables();
    const newEntry = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...timetableData,
    };
    const updated = [newEntry, ...existing];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return newEntry.id;
  } catch (error) {
    console.error('Failed to save timetable', error);
    return null;
  }
};

export const getSavedTimetables = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to parse saved timetables', error);
    return [];
  }
};

export const getTimetableById = (id) => {
  const timetables = getSavedTimetables();
  return timetables.find(t => t.id === id);
};

export const deleteTimetable = (id) => {
  try {
    const existing = getSavedTimetables();
    const updated = existing.filter(t => t.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return true;
  } catch (error) {
    console.error('Failed to delete timetable', error);
    return false;
  }
};
