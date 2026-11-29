function removeStudent() {

    let list = document.getElementById("studentList");

    if (list.lastElementChild) {
        list.lastElementChild.remove();
    }
    else {
        alert("Student list is empty!");
    }
}