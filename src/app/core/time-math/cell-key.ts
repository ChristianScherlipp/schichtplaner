export function cellKey(employeeId: string, start: number): string {
    const date = new Date(start);
    const year = date.getFullYear();
    const month = String(date.getMonth()+ 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${employeeId}|${year}-${month}-${day}`;
}