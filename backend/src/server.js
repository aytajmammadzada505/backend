require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 4000;
app.use(express.json());

app.use((req, _res, next) => {
    const date = new Date().toISOString();
    console.log(`[${date}] ${req.method} ${req.originalUrl}`);
    next();
});

let courses = [
    { id: 1, title: "Frontend Development", instructor: "Aysel Məmmədova", price: 350, isActive: true },
    { id: 2, title: "Backend Node.js", instructor: "Murad Əliyev", price: 400, isActive: true },
    { id: 3, title: "UI/UX Design", instructor: "Leyla Həsənova", price: 300, isActive: false },
];
let nextID = 4;

app.get("/api/courses", (req, res) => {
    const { active } = req.query;
    const filteredCourses = active === "true" || active === "false"
        ? courses.filter(course => course.isActive === (active === "true"))
        : courses;
    return res.status(200).json(filteredCourses);
});

app.get("/api/courses/:id", (req, res) => {
    const id = Number(req.params.id);
    const course = courses.find(item => item.id === id);
    if (!course) {
        return res.status(404).json({ message: "Kurs Tapılmadı" });
    }
    return res.status(200).json(course);
});

app.post("/api/courses", (req, res) => {
    const { title, instructor, price, isActive } = req.body;

    if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({ message: "Title boş ola bilməz" });
    }
    if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
        return res.status(400).json({ message: "Price 0-dan böyük olmalıdır" });
    }
    if (instructor !== undefined && (typeof instructor !== "string" || !instructor.trim())) {
        return res.status(400).json({ message: "Instructor boş ola bilməz" });
    }
    if (isActive !== undefined && typeof isActive !== "boolean") {
        return res.status(400).json({ message: "isActive boolean olmalıdır" });
    }

    const newCourse = {
        id: nextID++,
        title,
        instructor,
        price,
        isActive: isActive ?? true,
    };
    courses.push(newCourse);
    return res.status(201).json(newCourse);
});

app.delete("/api/courses/:id", (req, res) => {
    const id = Number(req.params.id);
    const course = courses.find(item => item.id === id);

    if (!course) {
        return res.status(404).json({ message: "Kurs tapılmadı" });
    }

    courses = courses.filter(item => item.id !== id);
    return res.status(200).json({ message: "Kurs silindi" });
});

app.patch("/api/courses/:id", (req, res) => {
    const id = Number(req.params.id);
    const course = courses.find(item => item.id === id);

    if (!course) {
        return res.status(404).json({ message: "404 Not Found" });
    }

    const { title, instructor, price, isActive } = req.body;

    if (title !== undefined && (typeof title !== "string" || !title.trim())) {
        return res.status(400).json({ message: "Title boş ola bilməz" });
    }
    if (instructor !== undefined && (typeof instructor !== "string" || !instructor.trim())) {
        return res.status(400).json({ message: "Instructor boş ola bilməz" });
    }
    if (price !== undefined && (typeof price !== "number" || !Number.isFinite(price) || price <= 0)) {
        return res.status(400).json({ message: "Price 0-dan böyük olmalıdır" });
    }
    if (isActive !== undefined && typeof isActive !== "boolean") {
        return res.status(400).json({ message: "isActive boolean olmalıdır" });
    }

    if (title !== undefined) course.title = title;
    if (instructor !== undefined) course.instructor = instructor;
    if (price !== undefined) course.price = price;
    if (isActive !== undefined) course.isActive = isActive;

    return res.status(200).json(course);
});

app.listen(PORT, () => {
    console.log(`Server ${PORT} portunda işləyir`);
});
