let user = {
    username: "Jale",
    age: 40,
    retirementAge: 65,

    setAge(newAge) {
        this.age = newAge;
    },

    getYearsBeforeRetirement() {
        let years = this.retirementAge - this.age;

        if (years > 0) {
       
            console.log(`İstifadəçi ${years} il sonra pensiya alacaq`);
        }
    }
};
console.log(user);
user.getYearsBeforeRetirement(); 
