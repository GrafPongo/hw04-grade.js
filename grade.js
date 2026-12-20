// grade სისტემა
let score = 51
// ანუ რამდენი ქულა გვაქვს
let grade;
// ქულა ცოტა შევცვალე 
score = 90
// სისტემა თუ რა ნიშანი მივიღეთ ქულების მიხედვით
if (score >= 90) {
  grade = "A";
} else if (score >= 80) {
  grade = "B";
} else if (score >= 70) {
  grade = "C";
} else if (score >= 60) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}
// ამოწმებს თუ 50-ზე მეტი ქულა მივიღეთ, თუ კი მაშინ Passed, თუ არა Not Passed 
const status = score >= 51 ? "passed" : "not passed";
// კომენტარს გვიბეჭდავს შესაბამის ნიშანზე, ანუ A, B, C, D, E, F
let note;
switch (grade) {
  case "A":
    note = "საღორ ზმა";
    break;
  case "B":
    note = "ვერი გუდ";
    break;
  case "C":
    note = "გუდ";
    break;
  case "D":
    note = "წავა რა";
    break;
  case "E":
    note = "მინიმალური გადამსვლელი";
    break;
  case "F":
    note = "თავიდან ჩააბარე ზმა არ გვაწყობს";
    break;
  default:
    note = "რავი";
    break;
}
// ეს უკვე გვიბეჭდავს საბოლოო შედეგს, ანუ ქულა, ნიშანი, სტატუსი და კომენტარი
console.log(`${score} -> ${grade}, ${status}, ${note}`);