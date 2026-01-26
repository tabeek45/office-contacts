import Papa from 'papaparse';
import { formatPhoneNumber } from './phoneFormatter';

export const parseContactsCSV = (file) => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: false,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          // Skip header row if it exists (assuming it contains "Employee ID" or similar)
          const data = results.data;
          const startIndex = (data[0] && data[0][0]?.toLowerCase().includes('id')) ? 1 : 0;
          
          const contacts = data.slice(startIndex).map(row => {
            // Mapping based on the provided column order:
            // 0: Employee ID
            // 1: Employee Name
            // 2: Designation
            // 3: Department
            // 4: Branch
            // 5: Location (Ignore)
            // 6: Email
            // 7: Office Cell
            // 8: Office Phone (Ignore)
            // 9: Office Phone Ext
            
            return {
              id: row[0] || '',
              name: row[1] || '',
              designation: row[2] || '',
              department: row[3] || '',
              branch: row[4] || '',
              email: row[6] || '',
              cell: formatPhoneNumber(row[7]),
              ext: (row[9] || '').toString().trim()
            };
          })
          .filter(contact => contact.name.trim() !== '') // Ensure name exists
          .sort((a, b) => a.name.localeCompare(b.name));
          
          resolve(contacts);
        } catch (error) {
          reject(error);
        }
      },
      error: (error) => {
        reject(error);
      }
    });
  });
};
