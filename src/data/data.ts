import { Period } from '../types/Period';

export const periodsData: Period[] = [
    {
        label: 'Литература',
        startYear: 1990,
        endYear: 1995,
        events: [
            { year: 1990, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
            {
                year: 1991,
                description: 'Sed do eiusmod tempor incididunt ut labore et dolore magna.',
            },
            { year: 1992, description: 'Ut enim ad minim veniam, quis nostrud exercitation.' },
            { year: 1993, description: 'Duis aute irure dolor in reprehenderit in voluptate.' },
        ],
    },
    {
        label: 'Кино',
        startYear: 1996,
        endYear: 2000,
        events: [
            { year: 1996, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing.' },
            { year: 1997, description: 'Excepteur sint occaecat cupidatat non proident.' },
            { year: 1999, description: 'Sunt in culpa qui officia deserunt mollit anim id est.' },
        ],
    },
    {
        label: 'Музыка',
        startYear: 2001,
        endYear: 2005,
        events: [
            { year: 2001, description: 'Lorem ipsum dolor sit amet consectetur.' },
            { year: 2002, description: 'Adipiscing elit sed do eiusmod tempor.' },
            { year: 2003, description: 'Incididunt ut labore et dolore magna aliqua.' },
            { year: 2004, description: 'Ut enim ad minim veniam quis nostrud.' },
            { year: 2005, description: 'Exercitation ullamco laboris nisi ut aliquip.' },
        ],
    },
    {
        label: 'Наука',
        startYear: 2006,
        endYear: 2010,
        events: [
            { year: 2006, description: 'Lorem ipsum dolor sit amet.' },
            { year: 2008, description: 'Consectetur adipiscing elit sed do.' },
            { year: 2010, description: 'Eiusmod tempor incididunt ut labore.' },
        ],
    },
    {
        label: 'Спорт',
        startYear: 2011,
        endYear: 2015,
        events: [
            { year: 2011, description: 'Lorem ipsum dolor sit amet consectetur.' },
            { year: 2012, description: 'Adipiscing elit sed do eiusmod.' },
            { year: 2013, description: 'Tempor incididunt ut labore et dolore.' },
            { year: 2014, description: 'Magna aliqua ut enim ad minim.' },
        ],
    },
    {
        label: 'Технологии',
        startYear: 2016,
        endYear: 2022,
        events: [
            { year: 2016, description: 'Lorem ipsum dolor sit amet.' },
            { year: 2018, description: 'Consectetur adipiscing elit.' },
            { year: 2020, description: 'Sed do eiusmod tempor incididunt.' },
            { year: 2022, description: 'Ut labore et dolore magna aliqua.' },
        ],
    },
];
