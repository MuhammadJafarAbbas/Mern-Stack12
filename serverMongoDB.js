import mongoose from 'mongoose';

async function connectDB() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/nodeTutorial');
        console.log('MongoDB Connected Successfully!');

        const studentSchema = new mongoose.Schema({
            name: String,
            age: Number,
            course: String
        });

        const Student = mongoose.model('Student', studentSchema);

        const student = await Student.create({
            name: 'Jafar',
            age: 22,
            course: 'BS Computer Science'
        });

        console.log('Student Saved:', student);

    } catch (error) {
        console.log(error);
    } finally {
        await mongoose.disconnect();
    }
}

connectDB();