// create.js — uses jsPDF directly (works even when html2canvas fails)
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("resumeForm");
  const preview = document.getElementById("preview");
  const downloadBtn = document.getElementById("downloadPDF");

  if (!form || !preview || !downloadBtn) return;

  downloadBtn.classList.add("hidden");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const get = (n) => (data.get(n) ? data.get(n).trim() : "");

    const fullName = get("fullName");
    const email = get("email");
    const phone = get("phone");
    const address = get("address");
    const tenthSchool = get("tenthSchool");
    const tenthBoard = get("tenthBoard");
    const tenthYear = get("tenthYear");
    const tenthGrade = get("tenthGrade");
    const twelfthSchool = get("twelfthSchool");
    const twelfthBoard = get("twelfthBoard");
    const twelfthYear = get("twelfthYear");
    const twelfthGrade = get("twelfthGrade");
    const gradCollege = get("gradCollege");
    const gradUniversity = get("gradUniversity");
    const gradYear = get("gradYear");
    const gradGrade = get("gradGrade");
    const jobTitle = get("jobTitle");
    const company = get("company");
    const duration = get("duration");
    const jobDetails = get("jobDetails");
    const skills = get("skills");

    if (!fullName || !email) {
      alert("⚠️ Full Name and Email are required!");
      return;
    }

    // Build HTML preview for browser
    preview.innerHTML = `
      <div id="resumeContent" style="
        background:#fff;
        color:#000;
        padding:25px;
        border-radius:10px;
        box-shadow:0 0 10px rgba(0,0,0,0.15);
        font-family:'Inter',Arial,sans-serif;
        line-height:1.6;
        font-size:14px;
      ">
        <h2 style="text-align:center;">${fullName}</h2>
        <p style="text-align:center; color:#555;">${email}${phone ? " | " + phone : ""}${address ? " | " + address : ""}</p>
        <hr style="border:none; border-top:1px solid #ccc; margin:20px 0;">
        <h3>Education</h3>
        <ul>
          <li><strong>10th:</strong> ${tenthSchool} (${tenthBoard}, ${tenthYear}) - ${tenthGrade}</li>
          <li><strong>12th:</strong> ${twelfthSchool} (${twelfthBoard}, ${twelfthYear}) - ${twelfthGrade}</li>
          <li><strong>Graduation:</strong> ${gradCollege} (${gradUniversity}, ${gradYear}) - ${gradGrade}</li>
        </ul>
        <h3>Experience</h3>
        <p>${jobTitle ? `<strong>${jobTitle}</strong> at ${company} (${duration})` : "No prior experience added."}</p>
        <p>${jobDetails}</p>
        <h3>Skills</h3>
        <p>${skills}</p>
      </div>
    `;

    downloadBtn.classList.remove("hidden");
    console.log("✅ Preview generated. Ready for PDF.");
  });

  // ✅ jsPDF direct text PDF method
  downloadBtn.addEventListener("click", async () => {
    const { jsPDF } = window.jspdf;
    if (!jsPDF) {
      alert("⚠️ jsPDF not loaded. Check your script tag.");
      return;
    }

    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const lineHeight = 20;
    let y = 60;
    const left = 60;

    const addLine = (text, offset = 0, bold = false) => {
      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.text(text, left, y + offset);
      y += lineHeight;
    };

    const fullName = form.fullName.value;
    const email = form.email.value;
    const phone = form.phone.value;
    const address = form.address.value;

    addLine(fullName, 0, true);
    addLine(`${email}${phone ? " | " + phone : ""}${address ? " | " + address : ""}`);

    y += 10;
    addLine("Education:", 0, true);
    addLine(`10th: ${form.tenthSchool.value}, ${form.tenthBoard.value}, ${form.tenthYear.value}, ${form.tenthGrade.value}`);
    addLine(`12th: ${form.twelfthSchool.value}, ${form.twelfthBoard.value}, ${form.twelfthYear.value}, ${form.twelfthGrade.value}`);
    addLine(`Graduation: ${form.gradCollege.value}, ${form.gradUniversity.value}, ${form.gradYear.value}, ${form.gradGrade.value}`);

    y += 10;
    addLine("Experience:", 0, true);
    if (form.jobTitle.value)
      addLine(`${form.jobTitle.value} at ${form.company.value} (${form.duration.value})`);
    if (form.jobDetails.value)
      addLine(form.jobDetails.value);

    y += 10;
    addLine("Skills:", 0, true);
    addLine(form.skills.value);

    doc.save(`CVCraft_Resume_${Date.now()}.pdf`);
    console.log("✅ PDF generated via jsPDF text method.");
  });
});
