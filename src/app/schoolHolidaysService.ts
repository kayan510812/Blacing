export interface Holiday {
  name: string;
  date: string;
  startDate?: string;
  endDate?: string;
  region?: string;
}

export async function getSchoolHolidays(schoolYear: string = '2025-2026'): Promise<Holiday[]> {
  try {
    const url = `https://opendata.rijksoverheid.nl/v1/sources/rijksoverheid/infotypes/schoolholidays/schoolyear/${schoolYear}?output=json`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    
    // Parse de response - adapt naar je behoeften
    const holidays: Holiday[] = [];
    
    if (data.value && Array.isArray(data.value)) {
      data.value.forEach((item: any) => {
        holidays.push({
          name: item.title || item.name,
          startDate: item.start,
          endDate: item.end,
          date: item.start,
          region: item.region,
        });
      });
    }

    // Sorteer op datum
    holidays.sort((a, b) => new Date(a.startDate || a.date).getTime() - new Date(b.startDate || b.date).getTime());
    
    return holidays;
  } catch (error) {
    console.error('Error fetching school holidays:', error);
    return [];
  }
}

export function getNextHoliday(holidays: Holiday[]): Holiday | null {
  const now = new Date();
  return holidays.find(holiday => new Date(holiday.startDate || holiday.date) > now) || null;
}
