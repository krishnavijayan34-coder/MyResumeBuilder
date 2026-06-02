import {
  Box,
  Typography,
  Button,
  Paper,
  TextField,
  Stack
} from "@mui/material";

import { useState, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Builder() {
  const [template, setTemplate] = useState(null);
  const resumeRef = useRef();

  const [resume, setResume] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
    skills: "",
    jobDescription: ""
  });

  const handleChange = (e) => {
    setResume({
      ...resume,
      [e.target.name]: e.target.value
    });
  };

  // 📄 DOWNLOAD PDF FUNCTION
  const handleDownload = async () => {
    const element = resumeRef.current;

    const canvas = await html2canvas(element, { scale: 2 });
    const data = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(data, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("ATS_Resume.pdf");
  };

  // 🟢 TEMPLATE SELECTION SCREEN
  if (!template) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f5f7fb"
        }}
      >
        <Paper sx={{ p: 4, textAlign: "center", borderRadius: 3 }}>
          <Typography variant="h4" fontWeight="bold">
            Choose ATS Resume Template
          </Typography>

          <Typography sx={{ mt: 1, color: "gray" }}>
            Select a professional ATS format
          </Typography>

          <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
            <Button variant="contained" onClick={() => setTemplate("classic")}>
              Classic ATS
            </Button>

            <Button variant="outlined" onClick={() => setTemplate("modern")}>
              Modern ATS
            </Button>

            <Button variant="outlined" onClick={() => setTemplate("minimal")}>
              Minimal ATS
            </Button>
          </Stack>
        </Paper>
      </Box>
    );
  }

  // 🟢 BUILDER + PREVIEW SCREEN
  return (
    <Box sx={{ display: "flex", gap: 2, p: 3, background: "#f5f7fb" }}>

      {/* LEFT SIDE - INPUT */}
      <Box sx={{ flex: 1 }}>

        <Typography variant="h5" fontWeight="bold">
          ATS Resume Builder
        </Typography>

        <Typography sx={{ color: "gray", mb: 2 }}>
          Fill details — system will format ATS resume automatically
        </Typography>

        {/* JOB DESCRIPTION */}
        <TextField
          fullWidth
          label="Job Description (for ATS keywords)"
          name="jobDescription"
          value={resume.jobDescription}
          onChange={handleChange}
          multiline
          rows={4}
          sx={{ mb: 2 }}
        />

        {/* PERSONAL INFO */}
        <TextField
          fullWidth
          label="Full Name"
          name="name"
          value={resume.name}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth
          label="Email"
          name="email"
          value={resume.email}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth
          label="Phone"
          name="phone"
          value={resume.phone}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth
          label="Location"
          name="location"
          value={resume.location}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />

        {/* SUMMARY */}
        <TextField
          fullWidth
          label="Professional Summary"
          name="summary"
          value={resume.summary}
          onChange={handleChange}
          multiline
          rows={3}
          sx={{ mb: 2 }}
        />

        {/* SKILLS */}
        <TextField
          fullWidth
          label="Skills (comma separated)"
          name="skills"
          value={resume.skills}
          onChange={handleChange}
        />

        {/* BUTTONS */}
        <Stack direction="row" spacing={2} sx={{ mt: 3 }}>

          <Button variant="contained">
            Save Resume
          </Button>

          <Button variant="outlined" onClick={handleDownload}>
            Download PDF
          </Button>

        </Stack>

      </Box>

      {/* RIGHT SIDE - ATS PREVIEW */}
      <Paper
        ref={resumeRef}
        sx={{
          flex: 1,
          p: 3,
          background: "white",
          fontFamily: "Arial"
        }}
      >

        <Typography variant="h6" fontWeight="bold">
          ATS Resume Preview ({template})
        </Typography>

        <Box sx={{ mt: 2 }}>

          {/* HEADER */}
          <Typography variant="h5" fontWeight="bold">
            {resume.name || "YOUR NAME"}
          </Typography>

          <Typography>
            {resume.email} | {resume.phone} | {resume.location}
          </Typography>

          <hr />

          {/* SUMMARY */}
          <Typography variant="h6">SUMMARY</Typography>
          <Typography>
            {resume.summary || "Professional summary goes here..."}
          </Typography>

          <hr />

          {/* SKILLS */}
          <Typography variant="h6">SKILLS</Typography>
          <Typography>
            {resume.skills || "React, Node, JavaScript, SQL"}
          </Typography>

          <hr />

          {/* EXPERIENCE */}
          <Typography variant="h6">EXPERIENCE</Typography>
          <Typography>
            (Add structured experience section next upgrade)
          </Typography>

          <hr />

          {/* EDUCATION */}
          <Typography variant="h6">EDUCATION</Typography>
          <Typography>
            (Add education section next upgrade)
          </Typography>

        </Box>

      </Paper>

    </Box>
  );
}