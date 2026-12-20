
const nam = [
    "Aarav", "Priya", "Rohan", "Ananya", "Vikram",
    "Sneha", "Kabir", "Meera", "Aditya", "Neha",
    "Arjun", "Ishita", "Rahul", "Kavya", "Siddharth",
    "Diya", "Karan", "Pooja", "Varun", "Riya",
    "Manav", "Aditi", "Yash", "Nisha", "Dev",
    "Simran", "Harsh", "Tanya", "Raj", "Isha",
    "Krishna", "Sanya", "Ritvik", "Manya", "Dhruv",
    "Anika", "Aman", "Shreya", "Nikhil", "Avni",
    "Rudra", "Tanvi", "Vihaan", "Myra", "Aryan",
    "Kiara", "Parth", "Jhanvi", "Reyansh", "Sara"
];

const ag = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
    31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
    41, 42, 43, 44, 45, 46, 47, 48, 49, 50
];

const cit = [
    "Mumbai", "Delhi", "Bengaluru", "Pune", "Hyderabad",
    "Chennai", "Kolkata", "Jaipur", "Ahmedabad", "Indore",
    "Bhopal", "Lucknow", "Patna", "Chandigarh", "Surat",
    "Nagpur", "Noida", "Gurugram", "Kanpur", "Agra",
    "Varanasi", "Amritsar", "Dehradun", "Ranchi", "Raipur",
    "Kochi", "Mysuru", "Vadodara", "Jodhpur", "Udaipur",
    "Thane", "Nashik", "Ludhiana", "Gwalior", "Jabalpur",
    "Coimbatore", "Madurai", "Visakhapatnam", "Vijayawada", "Mangaluru",
    "Faridabad", "Meerut", "Prayagraj", "Guwahati", "Shimla",
    "Srinagar", "Jammu", "Aurangabad", "Tirupati", "Rajkot"
];

const grad = [
    "A", "B", "A", "C", "B", "A", "B", "A", "C", "B",
    "A", "B", "C", "A", "B", "A", "C", "B", "A", "B",
    "C", "A", "B", "A", "C", "B", "A", "B", "C", "A",
    "B", "A", "C", "B", "A", "B", "C", "A", "B", "A",
    "C", "B", "A", "B", "C", "A", "B", "A", "C", "B"
];

const cla = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10
];


const data = nam.map((element , index) => {
    return{
        names : element,
        ages : ag[index],
        cities : cit[index],
        grades : grad[index],
        clss : cla[index]
    }
})


const output = document.getElementById("output");

function display(students){
    if(students.length === 0){
        output.innerHTML = '<h3>No matching student found</h3>';
        return
    }    
    
    output.innerHTML = students.map((dta) => {
        return`
        <div class="container">
        <p>Name - ${dta.names} </p>
        <p>Age - ${dta.ages}</p>
        <p>Address - ${dta.cities} </p>
        <p>Grades - ${dta.grades} </p>
        <p>Class - ${dta.clss} </p>
        </div>
            `
        }).join("")
}

display(data);

const search = document.querySelector(".search")
const searchbtn = document.querySelector(".submit")

searchbtn.addEventListener('click',() => {
    const searchvalue  = search.value.toLowerCase();
    const filterdata = data.filter((information) => {
        return(information.names.toLowerCase().startsWith(searchvalue))
    })
    display(filterdata)
})
