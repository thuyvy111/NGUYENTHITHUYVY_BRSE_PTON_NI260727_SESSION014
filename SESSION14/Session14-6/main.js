// Mảng lưu danh sách sách
let books = [];

// 1. Thêm sách mới
function createBook() {
    let id = prompt("Nhập ID sách:");
    let name = prompt("Nhập tên sách:");
    let author = prompt("Nhập tác giả:");
    let year = prompt("Nhập năm xuất bản:");

    books.push({
        id: id,
        name: name,
        author: author,
        year: year
    });

    alert("Thêm sách thành công!");
}

// 2. Hiển thị danh sách sách
function displayBook(arrayBooks) {
    for (let i = 0; i < arrayBooks.length; i++) {
        console.log(
            "ID: " + arrayBooks[i].id +
            " | Tên sách: " + arrayBooks[i].name +
            " | Tác giả: " + arrayBooks[i].author +
            " | Năm xuất bản: " + arrayBooks[i].year
        );
    }
}

// 3. Tìm kiếm sách theo tên
function searchBookByName() {
    let result = [];
    let searchName = prompt("Nhập tên sách cần tìm:");

    for (let i = 0; i < books.length; i++) {
        if (books[i].name.toLowerCase().includes(searchName.toLowerCase())) {
            result.push(books[i]);
        }
    }

    if (result.length === 0) {
        alert("Không tìm thấy sách nào!");
    } else {
        displayBook(result);
    }
}

// 4. Xóa sách theo ID
function deleteBookById() {
    let idBook = prompt("Nhập ID sách cần xóa:");

    let index = books.findIndex(book => book.id === idBook);

    if (index < 0) {
        alert("Không tìm thấy sách!");
    } else {
        books.splice(index, 1);
        alert("Xóa thành công!");
    }
}

// 5. Thoát chương trình
let exitProgram = false;

while (!exitProgram) {

    let choice = Number(
        prompt(
            "===== QUẢN LÝ SÁCH =====\n" +
            "1. Thêm sách mới\n" +
            "2. Hiển thị danh sách sách\n" +
            "3. Tìm kiếm sách theo tên\n" +
            "4. Xóa sách theo ID\n" +
            "5. Thoát chương trình\n" +
            "Nhập lựa chọn:"
        )
    );

    switch (choice) {

        case 1:
            createBook();
            break;

        case 2:
            displayBook(books);
            break;

        case 3:
            searchBookByName();
            break;

        case 4:
            deleteBookById();
            break;

        case 5:
            exitProgram = true;
            alert("Đã thoát chương trình!");
            break;

        default:
            alert("Lựa chọn không đúng! Hãy nhập từ 1 đến 5!");
    }
}