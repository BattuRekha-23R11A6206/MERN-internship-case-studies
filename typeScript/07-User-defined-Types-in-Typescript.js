"use strict";
//enum
var PatientStatus;
(function (PatientStatus) {
    PatientStatus[PatientStatus["Admitted"] = 0] = "Admitted";
    PatientStatus[PatientStatus["Discharged"] = 1] = "Discharged";
    PatientStatus[PatientStatus["UnderTreatment"] = 2] = "UnderTreatment";
})(PatientStatus || (PatientStatus = {}));
//tuple
let vitals = [120, 80];
//array of objects
let patients = [
    { id: 1, name: "Alice", age: 20, status: PatientStatus.Admitted, vitals: [120, 80] },
    { id: 2, name: "Bob", age: 25, status: PatientStatus.UnderTreatment, vitals: [130, 85] }
];
//class 
class Nurse {
    name;
    constructor(name) {
        this.name = name;
    }
    takeVitals(patient, vitals) {
        patient.vitals = vitals;
        console.log(this.name + " updated vitals for " + patient.name);
    }
}
//usage
let nurse = new Nurse("Sarah");
nurse.takeVitals(patients[0], [110, 70]);
console.log(patients[0]);
