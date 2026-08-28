let students = [];

// 1. Thêm sinh viên
function addStudent() {
    let name = prompt("Nhập tên sinh viên:");
    let age = Number(prompt("Nhập tuổi:"));
    let id = prompt("Nhập mã sinh viên (ID):");

    let student = {
        name: name,
        age: age,
        id: id
    };

    students.push(student);

    console.log("Đã thêm sinh viên!");
}

// 2. Hiển thị danh sách sinh viên
function showStudents() {
    if (students.length === 0) {
        console.log("Danh sách sinh viên đang trống!");
        return;
    }

    console.log("=== DANH SÁCH SINH VIÊN ===");

    for (let i = 0; i < students.length; i++) {
        console.log(
            "ID: " + students[i].id +
            " | Tên: " + students[i].name +
            " | Tuổi: " + students[i].age
        );
    }
}

// 3. Xóa sinh viên theo ID
function deleteStudent() {
    let id = prompt("Nhập ID sinh viên cần xóa:");

    let index = -1;

    for (let i = 0; i < students.length; i++) {
        if (students[i].id === id) {
            index = i;
            break;
        }
    }

    if (index !== -1) {
        students.splice(index, 1);
        console.log("Đã xóa sinh viên có ID: " + id);
    } else {
        console.log("Không tìm thấy sinh viên có ID: " + id);
    }
}

// Chương trình chính
while (true) {
    let choice = prompt(
        "=== QUẢN LÝ SINH VIÊN ===\n" +
        "1. Thêm sinh viên\n" +
        "2. Hiển thị danh sách\n" +
        "3. Xóa sinh viên theo ID\n" +
        "4. Thoát\n" +
        "Nhập lựa chọn:"
    );

    if (choice === "1") {
        addStudent();
    } else if (choice === "2") {
        showStudents();
    } else if (choice === "3") {
        deleteStudent();
    } else if (choice === "4") {
        console.log("Kết thúc chương trình.");
        break;
    } else {
        console.log("Lựa chọn không hợp lệ!");
    }
}