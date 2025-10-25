// Download functionality
function downloadFile() {
    // Get the selected option's value
    const selectElement = document.querySelector('#downloadSelect');
    const selectedFile = selectElement.value;

    // Create an anchor element to trigger the download
    const a = document.createElement('a');
    a.href = selectedFile; // Set the file path
    a.download = selectedFile; // Set the file name for download
    document.body.appendChild(a);
    a.click(); // Trigger the download
    document.body.removeChild(a); // Remove the anchor element
}

function downloadFile2() {
    const selectElement = document.querySelector('#downloadSelect2');
    const selectedFile = selectElement.value;

    const a = document.createElement('a');
    a.href = selectedFile;
    a.download = selectedFile;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

function downloadFile3() {
    const selectElement = document.querySelector('#downloadSelect3');
    const selectedFile = selectElement.value;

    const a = document.createElement('a');
    a.href = selectedFile;
    a.download = selectedFile;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

function downloadFile4() {
    const selectElement = document.querySelector('#downloadSelect4');
    const selectedFile = selectElement.value;

    const a = document.createElement('a');
    a.href = selectedFile;
    a.download = selectedFile;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

function downloadFile5() {
    const selectElement = document.querySelector('#downloadSelect5');
    const selectedFile = selectElement.value;

    const a = document.createElement('a');
    a.href = selectedFile;
    a.download = selectedFile;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

function downloadFile6() {
    const selectElement = document.querySelector('#downloadSelect6');
    const selectedFile = selectElement.value;

    const a = document.createElement('a');
    a.href = selectedFile;
    a.download = selectedFile;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}
