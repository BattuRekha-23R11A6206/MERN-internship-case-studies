function removedup(arr: number[]): number[] {
    const unique: number[] = [];
    for(let i= 0; i < arr.length; i++ ) {
        if(!unique.includes(arr[i])) {
            if(!unique.includes(arr[i])){
                unique.push(arr[i]);
            }
        }
    }
    return unique;
}

const arr = [6,7,8,8,8,8];
const result = removedup(arr);
console.log(result);