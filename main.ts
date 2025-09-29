import * as fs from 'node:fs';

interface GradeEntry {
    name: string;
    subject: string;
    grade: number;
}
interface SubjectAverage {
    subject: string;
    grade: number;
}

interface StudentAverage {
    student: string;
    grade: number;
}

interface GradesSummary {
    subjects: SubjectAverage[];
    students: StudentAverage[];
}

const filename = 'grades.csv';
const outputFilename = 'grades_summary.json';

function readGradesFromFile(filePath: string): GradeEntry[] {
    const data = fs.readFileSync(filePath, 'utf-8');
    const lines = data.trim().split('\n');
    const grades: GradeEntry[] = [];
    for (let i = 1; i < lines.length; i++) {
        const [name, subject, gradeStr] = lines[i].split(';');
        grades.push({ name, subject, grade: parseFloat(gradeStr) });
    }
    return grades;
}

function calculateAverages(grades: GradeEntry[]): GradesSummary {
    const subjectMap: { [key: string]: number[] } = {};
    const studentMap: { [key: string]: number[] } = {}; 
    grades.forEach(({ name, subject, grade }) => {
        if (!subjectMap[subject]) {
            subjectMap[subject] = [];
        }
        subjectMap[subject].push(grade);

        if (!studentMap[name]) {
            studentMap[name] = [];
        }
        studentMap[name].push(grade);
    });

    const subjects: SubjectAverage[] = Object.entries(subjectMap).map(([subject, grades]) => ({
        subject,
        grade: parseFloat((grades.reduce((a, b) => a + b, 0) / grades.length).toFixed(2))
    }));

    const students: StudentAverage[] = Object.entries(studentMap).map(([student, grades]) => ({
        student,
        grade: parseFloat((grades.reduce((a, b) => a + b, 0) / grades.length).toFixed(2))
    }));

    return { subjects, students };
}

function saveSummaryToFile(summary: GradesSummary, filePath: string): void {
    fs.writeFileSync(filePath, JSON.stringify(summary, null, 2), 'utf-8');
}

const grades = readGradesFromFile(filename);
const summary = calculateAverages(grades);
saveSummaryToFile(summary, outputFilename);








