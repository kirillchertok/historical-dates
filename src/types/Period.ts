export interface PeriodEvent {
    year: number;
    description: string;
}

export interface Period {
    label: string;
    startYear: number;
    endYear: number;
    events: PeriodEvent[];
}
