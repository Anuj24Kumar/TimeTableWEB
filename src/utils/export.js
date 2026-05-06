import * as XLSX from 'xlsx';

/**
 * Export a timetable grid to an Excel file
 * @param {Array} grid - The generated timetable grid
 * @param {string} fileName - Name of the output file
 */
export const exportToExcel = (grid, fileName = 'Timetable.xlsx') => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  // Format data for XLSX
  const data = grid.map((dayClasses, dayIndex) => {
    const row = { Day: days[dayIndex] || `Day ${dayIndex + 1}` };
    dayClasses.forEach((cls, periodIndex) => {
      row[`Period ${periodIndex + 1}`] = cls ? `${cls.name} (${cls.teacher})` : 'Free';
    });
    return row;
  });

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Timetable');
  
  // Auto-size columns roughly
  const colWidths = Object.keys(data[0]).map(() => ({ wch: 20 }));
  worksheet['!cols'] = colWidths;

  XLSX.writeFile(workbook, fileName);
};
