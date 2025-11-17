function app() {
  return {
    darkMode: localStorage.getItem('darkMode') === 'true',
    sidebarOpen: false,
    currentPage: 'dashboard',
    teachers: [],
    students: [],

    init() {
      this.$watch('darkMode', val => localStorage.setItem('darkMode', val));

      // 38 ta teacher
      const names = ["Irene Boyle","Cody Fahey","Ahmad Karimi","Layla Hassan","Olimjon To'xtayev","Zilola Karimova","Jasur Bek","Sarvar Xolmatov"];
      const subjects = ["Biology","Computer Science","Physics","Mathematics","English","History","Chemistry","Literature"];
      this.teachers = Array.from({length: 38}, (_, i) => ({
        id: i,
        initials: names[i%names.length].split(' ').map(n => n[0]).join(''),
        name: names[i%names.length] || `Teacher ${i+1}`,
        subject: subjects[i%subjects.length],
        rating: (Math.random() * 1.5 + 3.5).toFixed(1),
        exp: Math.floor(Math.random() * 30) + 5,
        phone: `+9989${Math.floor(Math.random()*90)+10}${Math.floor(Math.random()*9000000)+1000000}`,
        email: `teacher${i+1}@school.uz`
      }));

      // 60 ta student
      const sNames = ["Patsy Lang","Eva Fahey","Rosie Schuppe","Muhammad Ali","Aziza Karimova","Jasur Bek","Malika Sobirova","Shoxrux Mirzayev"];
      const sInitials = ["PL","EF","RS","MA","AK","JB","MS","SM"];
      this.students = Array.from({length: 60}, (_, i) => ({
        id: i,
        initials: sInitials[i%sInitials.length],
        name: sNames[i%sNames.length] || `Student ${i+1}`,
        grade: `Grade ${Math.floor(Math.random()*12)+1}`,
        age: Math.floor(Math.random()*10)+8,
        rating: (Math.random() * 2 + 3).toFixed(1),
        progress: Math.floor(Math.random()*41) + 60,
        phone: `+9989${Math.floor(Math.random()*90)+10}${Math.floor(Math.random()*9000000)+1000000}`,
        email: `student${i+1}@school.uz`
      }));
    }
  }
}