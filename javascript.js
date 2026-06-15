const certificates = [];

function issueCertificate() {

    const certId =
        document.getElementById("certId").value;

    const studentName =
        document.getElementById("studentName").value;

    const courseName =
        document.getElementById("courseName").value;

    certificates.push({
        certId,
        studentName,
        courseName
    });

    alert("Certificate Issued Successfully");
}

function verifyCertificate() {

    const verifyId =
        document.getElementById("verifyId").value;

    const cert =
        certificates.find(c => c.certId === verifyId);

    if(cert){

        document.getElementById("result").innerHTML =
        `
        <h3>Certificate Verified ✓</h3>
        <p>Name: ${cert.studentName}</p>
        <p>Course: ${cert.courseName}</p>
        `;

    } else {

        document.getElementById("result").innerHTML =
        "<h3>Certificate Not Found ❌</h3>";
    }
}