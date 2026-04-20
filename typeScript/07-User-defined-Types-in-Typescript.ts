//enum

enum PatientStatus {
    Admitted,
    Discharged,
    UnderTreatment
}

//tuple
let vitals: [number, number] = [120, 80];

//interface
interface Patient {
    id: number;
    name: string;
    age: number;
    status: PatientStatus;
    vitals: [number,number];
}


//array of objects
let patients: Patient[] = [
    { id: 1,name: "Alice", age: 20, status: PatientStatus.Admitted, vitals: [120, 80] },
    { id: 2,name: "Bob", age: 25, status: PatientStatus.UnderTreatment, vitals: [130, 85] }
];

//class 
class Nurse {
    constructor(public name: string) {}

    takeVitals(patient: Patient, vitals: [number, number]): void {
        patient.vitals = vitals;
        console.log(this.name + " updated vitals for " + patient.name);
    }
}

//usage
let nurse = new Nurse("Sarah");
nurse.takeVitals(patients[0],[110,70]);

console.log(patients[0]);
